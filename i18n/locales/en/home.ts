// locales/en/home.ts
// ============================================================================
export const home = {
  // Header
  header: {
    goodMorning: "Good Morning",
    goodAfternoon: "Good Afternoon",
    goodEvening: "Good Evening",
    welcomePlayer: "Welcome Player",
    welcomeBack: "Welcome Back",
    shortWelcome: "Hi there!",
    defaultLocation: "Your Location",
  },

  // Refresh
  refresh: {
    refreshing: "Refreshing content...",
    refreshComplete: "Content refreshed successfully",
    refreshError: "Failed to refresh content",
    pullToRefresh: "Pull down to refresh",
    release: "Release to refresh",
  },

  // Sports
  sports: {
    football: "Football",
    basketball: "Basketball",
    volleyball: "Volleyball",
    tennis: "Tennis",
    cricket: "Cricket",
    swimming: "Swimming",
    badminton: "Badminton",
    tabletennis: "Table Tennis",
    running: "Running",
    cycling: "Cycling",
    baseball: "Baseball",
    hockey: "Hockey",
    rugby: "Rugby",
    golf: "Golf",
    pickYourSport: "Pick Your Sport",
    selectSport: "Select Sport",
    allSports: "All Sports",
  },

  // Skill Levels
  skillLevels: {
    beginner: {
      label: "Beginner",
      description: "Starting out or learning the basics",
    },
    intermediate: {
      label: "Intermediate",
      description: "Has some experience and knowledge of the game",
    },
    advanced: {
      label: "Advanced",
      description: "Skilled player with high experience",
    },
    any: {
      label: "Any Level",
      description: "All skill levels welcome",
    },
  },

  // Post Creation
  createPost: {
    placeholder: "What's your next game?",
    whatIsYourGame: "What's your game?",
    choosePostType: "What type of post would you like to create?",

    // Main action - ADD THIS LINE TO FIX THE MISSING KEY
    createPost: "Create Post",

    // Form fields
    gameDetails: "Game Details",
    tellUsMore: "Tell us more about your {{sport}} game",
    describeGame: "Describe your game",
    gamePlaceholder:
      "Tell everyone about your game! What should players expect?",
    addMoreDetails: "Add more details to attract the right players",
    lookingGood: "Looking good!",
    howManyPlayers: "How many players do you need?",
    skillLevel: "What skill level is required?",
    player: "player",
    players: "players",

    // Booking related
    selectBooking: "Select Booking",
    linkVenueBooking: "Link your venue booking to your post",
    noBookingsFound: "No bookings found for {{sport}}",
    createBookingPrompt: "Create a new venue booking",
    createNewBooking: "Create New Booking",
    bookVenue: "Book Venue",

    actions: {
      createPost: "Create Post",
      creating: "Creating your post...",
      discardPost: "Discard Post?",
      discardConfirm:
        "Are you sure you want to discard this post? You'll lose all your progress.",
      discard: "Discard",
      keepEditing: "Keep Editing",
    },

    validation: {
      selectPostType: "Please select a post type",
      selectSport: "Please select a sport",
      describeGameRequired: "Please describe your game",
      specifyPlayers: "Please specify how many players you need",
      selectSkillLevel: "Please select a skill level",
    },

    success: {
      postCreated: "Your post has been created successfully!",
      postPublished: "Post published! Other players can now see it.",
    },

    errors: {
      postCreationFailed:
        "Failed to create post. Please check your network and try again.",
      validationError: "Please check your input data",
    },
  },

  // Post Types
  postTypes: {
    needPlayer: {
      label: "Looking for Players",
      shortLabel: "Players",
      description: "Find players to join your game or team",
    },
    teamChallenge: {
      label: "Team Challenge",
      shortLabel: "Challenge",
      description: "Challenge another team to a match",
    },
    openMatch: {
      label: "Open Match",
      shortLabel: "Open Game",
      description: "Anyone can join this casual game",
    },
  },

  // Filters
  filters: {
    title: "Find Players & Games",
    location: "Location",
    allLocations: "All Locations",
    nearby: "Nearby (2km)",
    inCity: "In City (10km)",
    inRegion: "In Region (25km)",
    activeFilters: "{{count}} active filters",
    clearFilters: "Clear All",
    selectLocation: "Select Location",
    withinRadius: "Within {{radius}}km radius",
    allSports: "All Sports",

    // Post type filters
    postTypes: {
      all: "All Types",
      players: "Looking for Players",
      teams: "Team Challenges",
      matches: "Open Matches",
    },
  },

  // Posts Display
  posts: {
    time: {
      now: "now",
      minutesAgo_one: "{{count}} minute ago",
      minutesAgo_other: "{{count}} minutes ago",
      hoursAgo_one: "{{count}} hour ago",
      hoursAgo_other: "{{count}} hours ago",
      daysAgo_one: "{{count}} day ago",
      daysAgo_other: "{{count}} days ago",
    },

    interactions: {
      like: "Like",
      likes: "{{count}} likes",
      share: "Share",
      contact: "Contact",
      interested: "Interested",
      interestedCount: "{{count}} interested",
    },

    venue: {
      outdoor: "Outdoor",
      indoor: "Indoor",
      facilities: "Facilities",
    },

    weather: {
      sunny: "Sunny",
      cloudy: "Cloudy",
      rainy: "Rainy",
      clear: "Clear",
      "partly cloudy": "Partly Cloudy",
    },

    emptyState: {
      title: "No Posts Found",
      description:
        "No posts match the current filters. Try adjusting your search criteria or create a new post.",
      createPost: "Create Post",
    },
  },
};
