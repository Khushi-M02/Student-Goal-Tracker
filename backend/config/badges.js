const badges = [
    // GETTING STARTED
    {
        badgeId: "FIRST_GOAL",
        title: "First Step",
        description: "Create your first goal.",
        icon: "🌱",
        category: "Getting Started",
        rarity: "Common",
        condition: "totalGoals",
        target: 1
    },
    {
        badgeId: "FIVE_CREATED",
        title: "Planner",
        description: "Create 5 goals.",
        icon: "📝",
        category: "Getting Started",
        rarity: "Common",
        condition: "totalGoals",
        target: 5
    },
    {
        badgeId: "TEN_CREATED",
        title: "Goal Setter",
        description: "Create 10 goals.",
        icon: "🎯",
        category: "Getting Started",
        rarity: "Rare",
        condition: "totalGoals",
        target: 10
    },
    {
        badgeId: "TWENTY_CREATED",
        title: "Ambitious Mind",
        description: "Create 20 goals.",
        icon: "🚀",
        category: "Getting Started",
        rarity: "Epic",
        condition: "totalGoals",
        target: 20
    },
    {
        badgeId: "THIRTY_CREATED",
        title: "Dream Builder",
        description: "Create 30 goals.",
        icon: "💡",
        category: "Getting Started",
        rarity: "Legendary",
        condition: "totalGoals",
        target: 30
    },

    // GOAL COMPLETION
    {
        badgeId: "ONE_COMPLETED",
        title: "First Victory",
        description: "Complete your first goal.",
        icon: "🥉",
        category: "Goal Completion",
        rarity: "Common",
        condition: "completedGoals",
        target: 1
    },
    {
        badgeId: "FIVE_GOALS",
        title: "Goal Getter",
        description: "Complete 5 goals.",
        icon: "🎯",
        category: "Goal Completion",
        rarity: "Common",
        condition: "completedGoals",
        target: 5
    },
    {
        badgeId: "TEN_GOALS",
        title: "Goal Master",
        description: "Complete 10 goals.",
        icon: "🏅",
        category: "Goal Completion",
        rarity: "Rare",
        condition: "completedGoals",
        target: 10
    },
    {
        badgeId: "TWENTY_FIVE_GOALS",
        title: "Goal Legend",
        description: "Complete 25 goals.",
        icon: "💎",
        category: "Goal Completion",
        rarity: "Epic",
        condition: "completedGoals",
        target: 25
    },
    {
        badgeId: "FIFTY_GOALS",
        title: "Unstoppable",
        description: "Complete 50 goals.",
        icon: "👑",
        category: "Goal Completion",
        rarity: "Legendary",
        condition: "completedGoals",
        target: 50
    },

    // CONSISTENCY
    {
        badgeId: "THREE_DAY_STREAK",
        title: "3-Day Spark",
        description: "Maintain a 3-day streak.",
        icon: "🔥",
        category: "Consistency",
        rarity: "Common",
        condition: "currentStreak",
        target: 3
    },
    {
        badgeId: "SEVEN_DAY_STREAK",
        title: "7-Day Warrior",
        description: "Maintain a 7-day streak.",
        icon: "⚡",
        category: "Consistency",
        rarity: "Rare",
        condition: "currentStreak",
        target: 7
    },
    {
        badgeId: "FOURTEEN_DAY_STREAK",
        title: "14-Day Star",
        description: "Maintain a 14-day streak.",
        icon: "🌟",
        category: "Consistency",
        rarity: "Rare",
        condition: "currentStreak",
        target: 14
    },
    {
        badgeId: "THIRTY_DAY_STREAK",
        title: "30-Day Champion",
        description: "Maintain a 30-day streak.",
        icon: "👑",
        category: "Consistency",
        rarity: "Epic",
        condition: "currentStreak",
        target: 30
    },
    {
        badgeId: "HUNDRED_DAY_STREAK",
        title: "100-Day Legend",
        description: "Maintain a 100-day streak.",
        icon: "💫",
        category: "Consistency",
        rarity: "Legendary",
        condition: "currentStreak",
        target: 100
    },

    // PRODUCTIVITY
    {
        badgeId: "EARLY_BIRD",
        title: "Early Bird",
        description: "Complete a goal before its deadline.",
        icon: "⏰",
        category: "Productivity",
        rarity: "Common",
        condition: "earlyCompletions",
        target: 1
    },
    {
        badgeId: "PERFECT_PLANNER",
        title: "Perfect Planner",
        description: "Create 5 goals with deadlines.",
        icon: "📅",
        category: "Productivity",
        rarity: "Rare",
        condition: "totalGoals",
        target: 5
    },
    {
        badgeId: "NEVER_GIVE_UP",
        title: "Never Give Up",
        description: "Complete a goal after making progress on it.",
        icon: "💪",
        category: "Productivity",
        rarity: "Epic",
        condition: "completedGoals",
        target: 1
    },
    {
        badgeId: "SPEED_RUNNER",
        title: "Speed Runner",
        description: "Complete 3 goals before their deadlines.",
        icon: "🏃",
        category: "Productivity",
        rarity: "Epic",
        condition: "earlyCompletions",
        target: 3
    },
    {
        badgeId: "PRODUCTIVITY_KING",
        title: "Productivity King",
        description: "Complete 10 goals before their deadlines.",
        icon: "🏆",
        category: "Productivity",
        rarity: "Legendary",
        condition: "earlyCompletions",
        target: 10
    }
];

module.exports = badges;