export default {
  translations: {
    common: {
      loading: 'Loading...',
      signingOut: 'Signing out...',
      logout: 'Logout',
      signOut: 'Sign Out',
      tryAgain: 'Try Again',
    },
    buttons: {
      goHome: 'Go to Home',
      goBack: 'Go Back',
    },
    navigation: {
      pages: 'Pages',
    },
    errors: {
      dataLoad: {
        title: 'Unable to Load Data',
        message: "We couldn't load your data. This could be due to a network issue or missing permissions.",
      },
    },
    pages: {
      notFound: {
        title: '404',
        heading: 'Page Not Found',
        subtitle: "The page you're looking for doesn't exist or has been moved.",
        footer: 'Need help? Contact support or check our documentation.',
      },
      home: {
        welcome: 'Welcome, {{name}}',
        subtitle: 'Get started by exploring the sections below.',
        cards: {
          dashboard: {
            title: 'Dashboard',
            description: 'View your key metrics and activity at a glance.',
          },
          team: {
            title: 'Team',
            description: 'Manage your team members and their roles.',
          },
          analytics: {
            title: 'Analytics',
            description: 'Track performance and gain data-driven insights.',
          },
        },
        gettingStarted: {
          title: 'Getting Started',
          description: 'This is a template app. Replace these cards and routes with your own content to build your application.',
        },
      },
    },
  },
};
