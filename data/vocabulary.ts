export interface Expression {
  expression: string
  definition: string
  type: string
  example?: string
  usage?: string
}

export const vocabularyData = {
  angerExpressions: [
    {
      expression: "hot-tempered",
      definition: "having a tendency to get angry easily",
      type: "adjective",
      example: "My boss is quite hot-tempered, so I try to approach him carefully when he's stressed.",
      usage: "Used to describe someone's personality trait",
    },
    {
      expression: "lose one's cool",
      definition: "to suddenly become very angry",
      type: "idiom",
      example: "I lost my cool when I saw the mess in the kitchen.",
      usage: "Informal expression for getting angry",
    },
    {
      expression: "tell someone off",
      definition: "to attack him or her verbally",
      type: "phrasal verb",
      example: "The teacher told the student off for being late again.",
      usage: "Used when someone scolds or criticizes angrily",
    },
    {
      expression: "lose one's temper",
      definition: "to suddenly become very angry that you cannot control yourself",
      type: "idiom",
      example: "I lost my temper when they kept interrupting me during the presentation.",
      usage: "More intense than 'lose one's cool'",
    },
    {
      expression: "have/throw a fit",
      definition: "to be very angry or shocked",
      type: "idiom",
      example: "She threw a fit when she found out her flight was cancelled.",
      usage: "Often implies dramatic or excessive anger",
    },
    {
      expression: "hit the roof",
      definition: "to suddenly become very angry",
      type: "idiom",
      example: "Dad hit the roof when he saw the dent in his car.",
      usage: "Suggests explosive anger",
    },
    {
      expression: "go ballistic",
      definition: "to suddenly become irrationally angry—the word ballistic refers to a missile launching",
      type: "idiom",
      example: "The coach went ballistic when the team missed the winning shot.",
      usage: "Very informal, suggests extreme anger",
    },
    {
      expression: "blow one's top",
      definition: "to lose one's temper",
      type: "idiom",
      example: "I thought he would blow his top when he heard the news.",
      usage: "Similar to 'hit the roof', suggests sudden explosive anger",
    },
    {
      expression: "hold it in/keep it inside",
      definition: "avoid expressing your feelings",
      type: "phrasal verb",
      example: "When I'm angry about something, I prefer to just hold it in.",
      usage: "Used for suppressing emotions",
    },
    {
      expression: "calm down",
      definition: "become quieter and more relaxed",
      type: "phrasal verb",
      example: "When I lose my cool, I take a deep breath and try to calm down.",
      usage: "Used for managing anger",
    },
    {
      expression: "let it go/shrug it off",
      definition: "decide not to be bothered by something",
      type: "idiom",
      example: "When someone tells me off, I just let it go.",
      usage: "Used for dismissing anger or annoyance",
    },
    {
      expression: "let off steam",
      definition: "get rid of your anger in a way that does not harm anyone; for example, by doing something active",
      type: "idiom",
      example: "Running helps me let off steam when I'm feeling angry about something.",
      usage: "Healthy way to deal with anger",
    },
    {
      expression: "vent",
      definition: "talk with someone you trust in order to express your anger at someone else",
      type: "verb",
      example: "When I'm upset about something, venting about it with a friend usually calms me down.",
      usage: "Talking through anger with others",
    },
  ],
  copingStrategies: ["hold it in/keep it inside", "calm down", "let it go/shrug it off", "let off steam", "vent"],
}
