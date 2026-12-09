export const BUSINESS_INFO = {
  name: 'Living Well Counseling Center',
  legalName: 'Living Well Counseling Center, LLC',
  shortName: 'Living Well',
  tagline: 'Heal the Past. Strengthen the Present.',
  heroHeading: 'Mental Health Counseling & Trauma Therapy in Tinton Falls, NJ',
  phone: '(732) 440-9330',
  phoneHref: 'tel:+17324409330',
  email: 'info@livingwellcounselingcenterllc.com',
  emailHref: 'mailto:info@livingwellcounselingcenterllc.com?subject=Reaching%20Out%20Regarding%20Therapy',
  address: {
    street: '55 Gilbert St N, Ste 3202',
    cityStateZip: 'Tinton Falls, NJ 07701',
    full: '55 Gilbert St N, Ste 3202, Tinton Falls, NJ 07701',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=55+Gilbert+St+N+Ste+3202+Tinton+Falls+NJ+07701',
    embedUrl:
      'https://www.google.com/maps?q=55+Gilbert+St+N,+Ste+3202,+Tinton+Falls,+NJ+07701&output=embed'
  },
  hours: 'Monday to Friday, 8 AM to 7 PM. Closed Saturday and Sunday.',
  hoursShort: 'Mon–Fri, 8 am – 7 pm · Closed Sat & Sun',
  consultation: 'Brief 15-minute consultation. We’ll get back to you within one business day.',
  pricing: {
    initialEvaluation: '1.5 hours – $225',
    individualTherapy: '50 minutes – $185',
    practiceType: 'Out-of-network, private-pay practice. Superbills provided.'
  },
  serviceLocations: ['Tinton Falls', 'Red Bank', 'Eatontown', 'Middletown', 'Shrewsbury', 'Long Branch'],
  formEndpoint: 'https://api.web3forms.com/submit',
  formAccessKey: '7073e44a-a0d8-4405-89d9-f6383582b51f',
  formSubject: 'New contact from livingwellcounselingcenterllc.com'
};

export const HOME_IMAGES = {
  heroPoster: 'https://www.livingwellcounselingcenterllc.com/_astro/hero-poster.JZ4zfckx_Z2bAUbS.jpg',
  heroVideoMobileMp4: 'https://www.livingwellcounselingcenterllc.com/media/hero-mobile.mp4',
  heroVideoMobileWebm: 'https://www.livingwellcounselingcenterllc.com/media/hero-mobile.webm',
  heroVideoDesktopMp4: 'https://www.livingwellcounselingcenterllc.com/media/hero.mp4',
  heroVideoDesktopWebm: 'https://www.livingwellcounselingcenterllc.com/media/hero.webm',
  heroPortrait: 'https://www.livingwellcounselingcenterllc.com/_astro/lindsey-polka-dot-doorway-hero-circle.BUjgCX-X_ZxqWYT.jpg',
  mindBodyOffice: 'https://www.livingwellcounselingcenterllc.com/_astro/office-teal-sofa-room.BwdBf6Bv_Zj36kq.jpg',
  founderMug: 'https://www.livingwellcounselingcenterllc.com/_astro/lindsey-blue-top-kitchen-mug.DNajK912_HRww0.jpg',
  founderDoorway: 'https://www.livingwellcounselingcenterllc.com/_astro/lindsey-blue-top-doorway-hands-clasped.CW7D5Vnb_27eIou.jpg',
  teamGroup: 'https://www.livingwellcounselingcenterllc.com/_astro/team-four-therapists-standing.CLXwWTvp_rRIBp.jpg',
  waitingRoom: 'https://www.livingwellcounselingcenterllc.com/_astro/waiting-room-grey-loveseat.D_B4e-ZO_1STNYg.jpg',
  consultationPortrait: 'https://www.livingwellcounselingcenterllc.com/_astro/lindsey-blue-top-door-frame-armchair.B9eLyutF_2slTx1.jpg'
};

export const THERAPISTS_SUMMARY = [
  {
    slug: 'meet-lindsey',
    route: '/meet-lindsey',
    name: 'Lindsey Capelli',
    credentials: 'LPC, NCC, SAC',
    role: 'Founder & Licensed Professional Counselor',
    license: 'License #37PC00529600',
    photo: 'https://www.livingwellcounselingcenterllc.com/_astro/lindsey-capelli-blue-top-portrait.Cgx0qtIn_1AtFNi.jpg',
    alt: 'Lindsey Capelli smiling, with long blonde hair and a light blue top with puffed sleeves, in front of a blue and gold painting',
    whoWeServe: 'Teens and adults',
    availability: 'Daytime, afternoon, late afternoon, and evening · In person and virtual',
    areasOfFocus: [
      'Complex trauma and PTSD',
      'Anxiety',
      'Mood and personality disorders',
      'Emotion regulation',
      'Life transitions',
      'Therapy for therapists'
    ]
  },
  {
    slug: 'lindsay-thompson-neill',
    route: '/team/lindsay-thompson-neill',
    name: 'Lindsay Thompson Neill',
    credentials: 'LPC',
    role: 'Licensed Professional Counselor',
    license: 'License #37PC00863200',
    photo: 'https://www.livingwellcounselingcenterllc.com/_astro/lindsay-thompson-neill-doorway-portrait.s1hdgcRK_Z1zOz5z.jpg',
    alt: 'Lindsay Thompson Neill smiling in a doorway, with blonde hair and bangs and a black long-sleeve top, one hand on the door frame',
    whoWeServe: 'Children, teens, and adults',
    availability: 'Daytime, afternoon, late afternoon, and evening · In person and virtual',
    areasOfFocus: [
      'Anxiety',
      'Trauma',
      'Life transitions',
      'Mood challenges',
      'Emotion regulation',
      'Personality disorders'
    ]
  },
  {
    slug: 'marina-fried',
    route: '/team/marina-fried',
    name: 'Marina Fried',
    credentials: 'LAMFT, LAC, NCC, CSC',
    role: 'Licensed Associate Marriage & Family Therapist · LAC',
    license: '',
    photo: 'https://www.livingwellcounselingcenterllc.com/_astro/marina-fried-cream-wall-portrait.Gd4wZZqB_Z2gqHHe.jpg',
    alt: 'Marina Fried smiling, with long dark hair, a black top and a black blazer, in front of a plain cream wall',
    whoWeServe: 'Adults and couples',
    availability: 'Daytime and afternoon · In person and virtual',
    areasOfFocus: ['Anxiety', 'Trauma', 'Mood', 'Life transitions', 'Supervision']
  },
  {
    slug: 'carly-frascino',
    route: '/team/carly-frascino',
    name: 'Carly Frascino',
    credentials: 'LCSW',
    role: 'Licensed Clinical Social Worker',
    license: '',
    photo: 'https://www.livingwellcounselingcenterllc.com/_astro/carly-frascino-office-portrait.ThNRLo2__Z1Er2rV.jpg',
    alt: 'Carly Frascino smiling, with long highlighted brown hair and a black tee, in front of a light wall',
    whoWeServe: 'Children, teens, and adults',
    availability: 'Late afternoon and evening · In person and virtual',
    areasOfFocus: [
      'Anxiety',
      'Trauma',
      'Mood and personality',
      'Addictions',
      'Emotion regulation',
      'Life transitions'
    ]
  }
];

export const WHAT_BRINGS_YOU_HERE = [
  {
    num: '01',
    slug: 'trauma-ptsd',
    route: '/conditions/trauma-ptsd',
    title: 'Trauma & PTSD',
    description:
      'Difficult experiences can continue to affect how you feel, respond, and connect with others. Whether you’re struggling with past trauma, feeling on edge, or finding yourself easily triggered, we’re here to help you move toward healing.',
    cta: 'Explore Trauma Therapy',
    image: 'https://www.livingwellcounselingcenterllc.com/_astro/lindsey-white-sweater-pointer-sofa.HY_iqGjC_Z8pt0K.jpg'
  },
  {
    num: '02',
    slug: 'anxiety',
    route: '/conditions/anxiety',
    title: 'Anxiety & Overthinking',
    description:
      'When your mind won’t slow down, even everyday situations can feel overwhelming. Therapy can help you manage worry, quiet overthinking, and feel more grounded and confident.',
    cta: 'Explore Anxiety Therapy',
    image: 'https://www.livingwellcounselingcenterllc.com/_astro/anxiety-lindsey-polka-dot-doorway.DCFmk_nc_Z1rpfGU.jpg'
  },
  {
    num: '03',
    slug: 'depression',
    route: '/conditions/depression',
    title: 'Depression & Feeling Disconnected',
    description:
      'Depression doesn’t always look like sadness. It can leave you feeling exhausted, unmotivated, numb, or disconnected from yourself and others. You don’t have to face those feelings alone.',
    cta: 'Explore Depression Therapy',
    image: 'https://www.livingwellcounselingcenterllc.com/_astro/lindsey-blue-top-kitchen-mug.DNajK912_HRww0.jpg'
  },
  {
    num: '04',
    slug: 'relationships-attachment',
    route: '/conditions/relationships-attachment',
    title: 'Relationships & Attachment',
    description:
      'Relationships can bring connection and joy, but also conflict, uncertainty, and emotional pain. Therapy can help you understand familiar patterns, improve communication, and build healthier, more fulfilling relationships.',
    cta: 'Explore Relationship Counseling',
    image: 'https://www.livingwellcounselingcenterllc.com/_astro/lindsey-blue-top-door-frame-hero.DjyhY6dl_2158rk.jpg'
  },
  {
    num: '05',
    slug: 'life-transitions',
    route: '/conditions/life-transitions',
    title: 'Life Transitions & Change',
    description:
      'Even positive changes can feel overwhelming. Whether you’re starting a new chapter, experiencing loss, or feeling uncertain about what’s next, therapy can help you find clarity, balance, and confidence.',
    cta: 'Explore Life Transitions',
    image: 'https://www.livingwellcounselingcenterllc.com/_astro/lindsey-blue-top-doorway-standing.C2bAvQMo_1v45Oo.jpg'
  },
  {
    num: '06',
    slug: 'emotional-regulation',
    route: '/conditions/emotional-regulation',
    title: 'Emotional Regulation & Overwhelm',
    description:
      'When emotions feel intense or difficult to manage, it can be hard to feel in control. Therapy can help you understand your emotional responses, develop coping skills, and respond to life’s challenges with greater confidence.',
    cta: 'Explore Emotional Regulation',
    image: 'https://www.livingwellcounselingcenterllc.com/_astro/emotional-regulation-lindsey-white-sweater-armchair.CSMWN3L6_Z1htuQa.jpg'
  },
  {
    num: '07',
    slug: 'grief-loss',
    route: '/conditions/grief-loss',
    title: 'Grief & Loss',
    description:
      'Grief can feel heavy, unpredictable, and isolating. Therapy offers a compassionate space to process loss, honor what matters, and find steady support at your own pace.',
    cta: 'Explore Grief & Loss',
    image: 'https://www.livingwellcounselingcenterllc.com/_astro/lindsey-lace-top-kitchen-mug.CJOGCOaW_1o6pV9.jpg'
  }
];

export const SPECIALTIES_SUMMARY = [
  {
    slug: 'brainspotting',
    route: '/specialties/brainspotting',
    title: 'Brainspotting',
    shortDesc: 'Brain-body therapy using fixed eye positions to process trauma and emotional blocks.'
  },
  {
    slug: 'emdr',
    route: '/specialties/emdr',
    title: 'EMDR',
    shortDesc: 'Eye Movement Desensitization and Reprocessing for unresolved memories and trauma.'
  },
  {
    slug: 'somatic-nervous-system-work',
    route: '/specialties/somatic-nervous-system-work',
    title: 'Somatic & Nervous System Work',
    shortDesc: 'Body-informed approaches supporting nervous system regulation and groundedness.'
  },
  {
    slug: 'dbt',
    route: '/specialties/dbt',
    title: 'Dialectical Behavior Therapy (DBT)',
    shortDesc: 'Skills for intense emotions, distress tolerance, mindfulness, and boundaries.'
  },
  {
    slug: 'cbt',
    route: '/specialties/cbt',
    title: 'Cognitive Behavioral Therapy (CBT)',
    shortDesc: 'Exploring connections between thoughts, feelings, and behaviors.'
  },
  {
    slug: 'compassion-focused-therapy',
    route: '/specialties/compassion-focused-therapy',
    title: 'Compassion-Focused Therapy (CFT)',
    shortDesc: 'Addressing shame and self-criticism with warmth and emotional safety.'
  },
  {
    slug: 'mindfulness',
    route: '/specialties/mindfulness',
    title: 'Mindfulness',
    shortDesc: 'Present-moment awareness practices for calm, clarity, and resilience.'
  }
];

export const CLIENT_REVIEWS = [
  {
    reviewer: 'Hannah',
    source: 'Google review',
    rating: 5,
    quote:
      '“I can’t speak highly enough of the therapists at Living Well. Incredibly kind, supportive and thoughtful in their clinical approach. Also, highly trained in some of the most incredible interventions available. Definitely recommend trying brainspotting!”'
  },
  {
    reviewer: 'Michael',
    source: 'Google review',
    rating: 5,
    quote:
      '“…I have to say that initially I was skeptical but Lindsey quickly provided a map of our treatment and we began to do the work. The environment is very calming and relaxing. Her professionalism and friendly, open demeanor make it easy to show up, sit down, and find some of the answers to the questions you have about yourself. …”'
  },
  {
    reviewer: 'Heather',
    source: 'Google review',
    rating: 5,
    quote:
      '“…Taking the first step in making the call was the hardest part, the rest has been fulfilling for me. If you are struggling especially in trauma, please do yourself a favor - make the call to Living Well. Life is too short not to Live Well.”'
  },
  {
    reviewer: 'Sydney',
    source: 'Google review',
    rating: 5,
    quote:
      '“I regularly collaborated with the Living Well Counseling Center while I worked as a local business development rep for a treatment center in the same town. … When our clients needed local supportive services and after care, the Living Well Counseling Center was my top recommendation and still is.”'
  }
];

export const NAV_GROUPS = [
  {
    title: 'Who We Are',
    items: [
      { label: 'Who We Are Overview', to: '/who-we-are' },
      { label: 'Meet Lindsey', to: '/meet-lindsey' },
      { label: 'Our Team', to: '/team' }
    ]
  },
  {
    title: 'Services',
    items: [
      { label: 'All Services', to: '/services' },
      { label: 'Individual Therapy', to: '/services/individual-therapy' },
      { label: 'Virtual Therapy', to: '/services/virtual-therapy' },
      { label: 'Consultation for Clinicians', to: '/consultation-for-clinicians' }
    ]
  },
  {
    title: 'Conditions',
    items: [
      { label: 'All Conditions', to: '/conditions' },
      { label: 'Trauma & PTSD', to: '/conditions/trauma-ptsd' },
      { label: 'Anxiety', to: '/conditions/anxiety' },
      { label: 'Depression', to: '/conditions/depression' },
      { label: 'Relationships & Attachment', to: '/conditions/relationships-attachment' },
      { label: 'Life Transitions', to: '/conditions/life-transitions' },
      { label: 'Grief & Loss', to: '/conditions/grief-loss' },
      { label: 'Emotional Regulation', to: '/conditions/emotional-regulation' }
    ]
  },
  {
    title: 'Specialties',
    items: [
      { label: 'All Specialties', to: '/specialties' },
      { label: 'Brainspotting', to: '/specialties/brainspotting' },
      { label: 'EMDR', to: '/specialties/emdr' },
      { label: 'Somatic & Nervous System Work', to: '/specialties/somatic-nervous-system-work' },
      { label: 'Dialectical Behavior Therapy (DBT)', to: '/specialties/dbt' },
      { label: 'Cognitive Behavioral Therapy (CBT)', to: '/specialties/cbt' },
      { label: 'Compassion-Focused Therapy (CFT)', to: '/specialties/compassion-focused-therapy' },
      { label: 'Mindfulness', to: '/specialties/mindfulness' }
    ]
  },
  {
    title: 'Resources & Legal',
    items: [
      { label: 'Articles', to: '/articles' },
      { label: 'Contact & Consultation', to: '/contact' },
      { label: 'Good Faith Estimate', to: '/good-faith-estimate' },
      { label: 'Privacy Policy', to: '/privacy-policy' }
    ]
  }
];

export const TEAM_COMPARISON = {
  therapists: [
    { short: 'Lindsey C.', full: 'Lindsey Capelli', route: '/meet-lindsey' },
    { short: 'Lindsay T.', full: 'Lindsay Thompson Neill', route: '/team/lindsay-thompson-neill' },
    { short: 'Marina F.', full: 'Marina Fried', route: '/team/marina-fried' },
    { short: 'Carly F.', full: 'Carly Frascino', route: '/team/carly-frascino' }
  ],
  groups: [
    {
      title: 'Who they see',
      rows: [
        { label: 'Children', values: [false, true, false, true] },
        { label: 'Teens', values: [true, true, false, true] },
        { label: 'Adults', values: [true, true, true, true] },
        { label: 'Couples', values: [false, false, true, false] }
      ]
    },
    {
      title: 'Areas of focus',
      rows: [
        { label: 'Anxiety', values: [true, true, true, true] },
        { label: 'Trauma', values: [true, true, true, true] },
        { label: 'Mood', values: [true, true, true, true] },
        { label: 'Personality disorders', values: [true, true, false, true] },
        { label: 'Life transitions', values: [true, true, true, true] },
        { label: 'Emotion regulation', values: [true, true, false, true] },
        { label: 'Addictions', values: [false, false, false, true] },
        { label: 'Therapy for therapists', values: [true, false, false, false] },
        { label: 'Supervision', values: [false, false, true, false] }
      ]
    },
    {
      title: 'Availability',
      rows: [
        { label: 'Daytime', values: [true, true, true, false] },
        { label: 'Afternoon', values: [true, true, true, false] },
        { label: 'Late afternoon', values: [true, true, false, true] },
        { label: 'Evening', values: [true, true, false, true] }
      ]
    }
  ]
};
