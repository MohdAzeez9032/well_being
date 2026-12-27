import { Language } from '../i18n/translations';

/** A short definition written for the public. Medical wording stays tied to a cited lesson. */
export interface PlainDefinition {
  term: string;
  plainLanguage: string;
}

export type AudioSectionId = 'intro' | 'keyPoints' | 'deepDive' | 'takeaway';

/** Timing stays empty until a reviewed recording is attached. */
export interface AudioCue {
  id: string;
  sectionId: AudioSectionId;
  startSeconds: number | null;
}

/**
 * Audio slot for a lesson. `src` stays null until a human-approved recording exists.
 * The transcript is the lesson text already on the page, so a later recording has a fixed script.
 */
export interface LessonAudio {
  src: string | null;
  mimeType: 'audio/mpeg' | 'audio/mp4' | null;
  transcript: string | null;
  durationSeconds: number | null;
  cues: AudioCue[];
}

export interface LessonSource {
  name: string;
  organization: string;
  url: string;
}

export interface LessonBody {
  intro: string;
  keyPoints: string[];
  deepDive?: {
    subtitle: string;
    description: string;
    tableHeaders?: [string, string, string];
    tableData?: { col1: string; col2: string; col3: string }[];
    bulletList?: string[];
  };
  takeaway: string;
}

export interface PublishableLesson {
  id: string;
  title: string;
  reviewedDate: string;
  source: LessonSource;
  content: LessonBody;
  definitions?: PlainDefinition[];
  audio?: LessonAudio;
}

/**
 * English-only definitions. Hindi and Telugu definitions are intentionally absent:
 * this module does not machine-translate medical wording and then mark it published.
 * Each line restates a definition already used by NCI, WHO, or CDC public pages.
 */
const englishDefinitions: Record<string, PlainDefinition[]> = {
  'cancer-basics': [
    {
      term: 'Cancer',
      plainLanguage:
        'A disease in which some of the body’s cells grow when they should not, and can spread into nearby tissue or to other parts of the body.',
    },
    {
      term: 'Benign tumor',
      plainLanguage:
        'A lump of tissue that is not cancer. It does not invade nearby tissue. Some benign tumors still need medical care because of where they grow.',
    },
    {
      term: 'Malignant tumor',
      plainLanguage:
        'A cancerous tumor. Its cells can invade nearby tissue and can travel to other parts of the body.',
    },
    {
      term: 'Metastasis',
      plainLanguage:
        'The spread of cancer from the place it first formed to another part of the body. The new tumor keeps the name of the original cancer.',
    },
  ],
  'tb-basics': [
    {
      term: 'Tuberculosis (TB)',
      plainLanguage:
        'An infectious disease caused by the bacterium Mycobacterium tuberculosis. It most often affects the lungs and can also affect other organs.',
    },
    {
      term: 'Latent TB infection',
      plainLanguage:
        'TB germs are in the body but inactive. The person does not feel sick and cannot spread TB to other people.',
    },
    {
      term: 'TB disease',
      plainLanguage:
        'The germs are active and multiplying. The person may feel sick. TB disease in the lungs or throat can spread through the air.',
    },
  ],
  'tb-transmission': [
    {
      term: 'Airborne spread',
      plainLanguage:
        'TB germs leave the body in the air when a person with TB disease of the lungs or throat coughs, speaks, or sings. Nearby people can breathe those germs in.',
    },
    {
      term: 'Not spread by touch or shared food',
      plainLanguage:
        'CDC states that TB is not spread by shaking hands, sharing food or drink, touching bed linens or toilet seats, sharing toothbrushes, or kissing.',
    },
  ],
};

export function isPublishableLesson<T extends PublishableLesson>(lesson: T): boolean {
  const reviewed = lesson.reviewedDate?.trim() ?? '';
  const url = lesson.source?.url?.trim() ?? '';
  const organization = lesson.source?.organization?.trim() ?? '';
  const hasBody = Boolean(lesson.content?.intro?.trim()) && lesson.content.keyPoints.length > 0;
  return reviewed.length > 0 && organization.length > 0 && /^https:\/\//.test(url) && hasBody && lesson.title.trim().length > 0;
}

export function narrationScript(lesson: PublishableLesson): string {
  const parts = [lesson.title, lesson.content.intro, ...lesson.content.keyPoints];
  if (lesson.content.deepDive) {
    parts.push(lesson.content.deepDive.subtitle, lesson.content.deepDive.description);
    for (const item of lesson.content.deepDive.bulletList ?? []) parts.push(item);
  }
  parts.push(lesson.content.takeaway);
  return parts.filter((part) => part.trim().length > 0).join('\n\n');
}

export function buildAudioSlot(lesson: PublishableLesson): LessonAudio {
  const cues: AudioCue[] = [
    { id: `${lesson.id}-intro`, sectionId: 'intro', startSeconds: null },
    { id: `${lesson.id}-points`, sectionId: 'keyPoints', startSeconds: null },
  ];
  if (lesson.content.deepDive) {
    cues.push({ id: `${lesson.id}-deep-dive`, sectionId: 'deepDive', startSeconds: null });
  }
  cues.push({ id: `${lesson.id}-takeaway`, sectionId: 'takeaway', startSeconds: null });

  return {
    src: null,
    mimeType: null,
    transcript: narrationScript(lesson),
    durationSeconds: null,
    cues,
  };
}

export function withLessonSupport<T extends PublishableLesson>(lesson: T, language: Language): T {
  return {
    ...lesson,
    definitions: language === 'en' ? englishDefinitions[lesson.id] : undefined,
    audio: buildAudioSlot(lesson),
  };
}

export function publishLessons<T extends PublishableLesson>(lessons: T[], language: Language): T[] {
  return lessons.filter(isPublishableLesson).map((lesson) => withLessonSupport(lesson, language));
}
