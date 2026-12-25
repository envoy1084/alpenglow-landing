/** Questions people ask before they download. The page and its structured data both read them from here. */

export interface Question {
  readonly id: string
  readonly question: string
  readonly answer: string
}

export const questions: ReadonlyArray<Question> = [
  {
    id: "price",
    question: "Is it really free?",
    answer: "Yes. Alpenglow is a personal project and is not for sale. It has no ads, no accounts and nothing to buy."
  },
  {
    id: "mac",
    question: "Which Macs can run it?",
    answer:
      "Any Mac with Apple silicon, 16 GB of memory and macOS 15 or later. It was made and tested on an M3 Pro. On a slower chip, turn the picture quality down in the settings."
  },
  {
    id: "windows",
    question: "Is there a Windows, iPhone or console version?",
    answer: "No. The game runs on its own engine, written for the Mac in Swift and Metal."
  },
  {
    id: "place",
    question: "Is it a real place?",
    answer:
      "Yes. It is Lake Brienz in the Bernese Oberland, between Bönigen, Iseltwald and the Giessbach falls. The mountains, the lake bed, the woods and the houses come from open data of the Swiss survey, swisstopo."
  },
  {
    id: "kayak",
    question: "I have never paddled. Is it hard?",
    answer:
      "No. Lena gives a short lesson, about five minutes long. If you would rather stay dry, switch off turning over in the settings."
  },
  {
    id: "controller",
    question: "Does it work with a controller?",
    answer:
      "Yes. The right trigger paddles, the left trigger backs up and the left stick steers. You can change every key and button, and there are layouts for one hand."
  },
  {
    id: "open",
    question: "Why does macOS stop me the first time?",
    answer:
      "Apple has not checked the app yet. Open it once, choose Done, then go to System Settings, Privacy & Security, scroll down and choose Open Anyway. You only do this once."
  },
  {
    id: "privacy",
    question: "Does the game collect anything?",
    answer: "Nothing. It never connects to the internet. Your trips, settings and photos stay on your Mac."
  }
]
