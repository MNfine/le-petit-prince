type DialogPosition = 'left' | 'right';

interface DialogItem {
  speaker: string;
  text: string;
  position?: DialogPosition;
}

export const snakeDialogues: DialogItem[] = [
  {
    speaker: "Snake",
    text: "Good evening.",
    position: "left"
  },
  {
    speaker: "Little Prince",
    text: "Good evening. What planet have I come to?",
    position: "right"
  },
  {
    speaker: "Snake",
    text: "You are on Earth, in Africa. You have fallen in the desert.",
    position: "left"
  },
  {
    speaker: "Little Prince",
    text: "Ah! Then there are no people on Earth?",
    position: "right"
  },
  {
    speaker: "Snake",
    text: "This is the desert. There are no people in the desert. The Earth is large.",
    position: "left"
  },
  {
    speaker: "Little Prince",
    text: "I am lonely among men...",
    position: "right"
  },
  {
    speaker: "Snake",
    text: "You are also lonely among men. I can help you, someday, if you grow too homesick for your planet.",
    position: "left"
  },
  {
    speaker: "Snake",
    text: "I can...",
    position: "left"
  },
  {
    speaker: "Little Prince",
    text: "Oh! I think I understand you. But why do you always speak in riddles?",
    position: "right"
  },
  {
    speaker: "Snake",
    text: "I solve all riddles.",
    position: "left"
  }
];

export const roseGardenDialogues: DialogItem[] = [
  {
    speaker: "Little Prince",
    text: "Good morning...",
    position: "right" as "right"
  },
  {
    speaker: "Roses",
    text: "Good morning",
    position: "left"
  },
  {
    speaker: "Little Prince",
    text: "You're... you're so beautiful!",
    position: "right"
  },
  {
    speaker: "Roses",
    text: "Yes, we were born at the same time as the sun.",
    position: "left"
  },
  {
    speaker: "Little Prince",
    text: "But my rose told me she was unique in all the world...",
    position: "right"
  },
  {
    speaker: "Little Prince",
    text: "(thinking) There are five thousand roses in this garden... and yet, she thought she was unique.",
    position: "right"
  },
  {
    speaker: "Little Prince",
    text: "(with tears) She is not a common rose at all... she is my rose.",
    position: "right"
  }
];

export const foxMeetingDialogues: DialogItem[] = [
  {
    speaker: "Fox",
    text: "Good morning.",
    position: "left"
  },
  {
    speaker: "Little Prince",
    text: "Good morning. Who are you? You're very pretty...",
    position: "right"
  },
  {
    speaker: "Fox",
    text: "I'm a fox.",
    position: "left"
  },
  {
    speaker: "Little Prince",
    text: "Come and play with me. I'm so sad...",
    position: "right"
  },
  {
    speaker: "Fox",
    text: "I cannot play with you. I am not tamed.",
    position: "left"
  },
  {
    speaker: "Little Prince",
    text: "What does 'tamed' mean?",
    position: "right"
  },
  {
    speaker: "Fox",
    text: "It means to establish ties. Right now, you're just a little boy like a hundred thousand other little boys. I have no need of you.",
    position: "left"
  },
  {
    speaker: "Little Prince",
    text: "What must I do to tame you?",
    position: "right"
  },
  {
    speaker: "Fox",
    text: "You must be very patient. First, sit down a little way from me, like that, in the grass. I shall look at you out of the corner of my eye, and you will say nothing.",
    position: "left"
  }
];

export const foxWisdomDialogues: DialogItem[] = [
  {
    speaker: "Fox",
    text: "My life is monotonous. I hunt chickens; men hunt me. But if you tame me, my life will be filled with sunshine.",
    position: "left"
  },
  {
    speaker: "Fox",
    text: "I shall know the sound of footsteps that will be different from all the others. Other footsteps send me back underground. Yours will call me out of my burrow, like music.",
    position: "left"
  },
  {
    speaker: "Little Prince",
    text: "I think I understand. There's a flower... I think she has tamed me.",
    position: "right"
  },
  {
    speaker: "Fox",
    text: "One only understands the things that one tames. Men no longer have time to understand anything.",
    position: "left"
  },
  {
    speaker: "Little Prince",
    text: "What do you mean by 'tame'?",
    position: "right"
  },
  {
    speaker: "Fox",
    text: "It means to establish ties. To me, you are still nothing more than a little boy who is just like a hundred thousand other little boys. And I have no need of you.",
    position: "left"
  },
  {
    speaker: "Fox",
    text: "And you, on your part, have no need of me. To you, I am nothing more than a fox like a hundred thousand other foxes. But if you tame me, then we shall need each other.",
    position: "left"
  },
  {
    speaker: "Fox",
    text: "To me, you will be unique in all the world. To you, I shall be unique in all the world...",
    position: "left"
  },
  {
    speaker: "Little Prince",
    text: "I am beginning to understand. There is a flower... I think she has tamed me...",
    position: "right"
  },
  {
    speaker: "Fox",
    text: "If you want a friend, tame me!",
    position: "left"
  },
  {
    speaker: "Little Prince",
    text: "What must I do?",
    position: "right"
  },
  {
    speaker: "Fox",
    text: "You must be very patient. You'll sit a little distance from me. I'll watch you out of the corner of my eye, and you'll say nothing.",
    position: "left"
  },
  {
    speaker: "Fox",
    text: "But each day, you may sit a little closer...",
    position: "left"
  },
  {
    speaker: "Little Prince",
    text: "And so we built a friendship, day by day...",
    position: "right"
  },
  {
    speaker: "Fox",
    text: "It would have been better to come back at the same hour. If you come at four in the afternoon, I'll begin to be happy by three o'clock.",
    position: "left"
  },
  {
    speaker: "Fox",
    text: "The more time passes, the happier I'll feel! By four o'clock, I shall be worrying and jumping about. I shall show you how happy I am!",
    position: "left"
  },
  {
    speaker: "Fox",
    text: "But if you come at just any time, I shall never know when my heart is ready to greet you...",
    position: "left"
  },
  {
    speaker: "Little Prince",
    text: "One must observe the proper rites...",
    position: "right"
  },
  {
    speaker: "Fox",
    text: "Yes. Rites are what make one day different from other days, one hour from other hours.",
    position: "left"
  },
  {
    speaker: "Little Prince",
    text: "Now I must go. I have made friends to say goodbye to...",
    position: "right"
  },
  {
    speaker: "Fox",
    text: "Ah! I shall cry.",
    position: "left"
  },
  {
    speaker: "Little Prince",
    text: "It's your own fault. I never wished you any harm, but you wanted me to tame you...",
    position: "right"
  },
  {
    speaker: "Fox",
    text: "Yes, that is so.",
    position: "left"
  },
  {
    speaker: "Little Prince",
    text: "But now you're going to cry!",
    position: "right"
  },
  {
    speaker: "Fox",
    text: "Yes, that is so.",
    position: "left"
  },
  {
    speaker: "Little Prince",
    text: "Then it has done you no good at all!",
    position: "right"
  },
  {
    speaker: "Fox",
    text: "It has done me good because of the color of the wheat fields.",
    position: "left"
  },
  {
    speaker: "Little Prince",
    text: "Is there anything else?",
    position: "right"
  },
  {
    speaker: "Fox",
    text: "Here is my secret. It's quite simple: One sees clearly only with the heart. What is essential is invisible to the eye.",
    position: "left"
  },
  {
    speaker: "Little Prince",
    text: "What is essential is invisible to the eye...",
    position: "right"
  },
  {
    speaker: "Fox",
    text: "It's the time you spent on your rose that makes your rose so important.",
    position: "left"
  },
  {
    speaker: "Little Prince",
    text: "It's the time I spent on my rose...",
    position: "right"
  },
  {
    speaker: "Fox",
    text: "You become responsible, forever, for what you have tamed.",
    position: "left"
  },
  {
    speaker: "Little Prince",
    text: "I am responsible for my rose...",
    position: "right"
  },
  {
    speaker: "Fox",
    text: "Goodbye. And now here is my secret, a very simple secret: It is only with the heart that one can see rightly; what is essential is invisible to the eye.",
    position: "left"
  },
  {
    speaker: "Little Prince",
    text: "What is essential is invisible to the eye... I shall never forget.",
    position: "right"
  }
];
