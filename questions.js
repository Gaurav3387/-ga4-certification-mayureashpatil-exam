// Question bank extracted from the user-provided GA4 Certification (2026) practice document.
window.GA4_QUESTION_BANK = [
  {
    "id": 1,
    "question": "Which hierarchy accurately represents the structure of a Google Analytics 4 account?",
    "options": [
      {
        "letter": "A",
        "text": "Property > Account > View"
      },
      {
        "letter": "B",
        "text": "Account > Property > Data Stream"
      },
      {
        "letter": "C",
        "text": "Organization > View > Data Stream"
      },
      {
        "letter": "D",
        "text": "Account > Data Stream > View"
      }
    ],
    "correct": "B",
    "section": "Account Structure, Setup & Governance"
  },
  {
    "id": 2,
    "question": "What is the foundational data model used by Google Analytics 4 for collecting and reporting user activity?",
    "options": [
      {
        "letter": "A",
        "text": "Session-based model"
      },
      {
        "letter": "B",
        "text": "Pageview-based model"
      },
      {
        "letter": "C",
        "text": "Event-based model"
      },
      {
        "letter": "D",
        "text": "Hit-type model"
      }
    ],
    "correct": "C",
    "section": "Account Structure, Setup & Governance"
  },
  {
    "id": 3,
    "question": "A business owns one website, one iOS app, and one Android app, and wants unified reporting in GA4. What is the recommended setup?",
    "options": [
      {
        "letter": "A",
        "text": "One property with three data streams"
      },
      {
        "letter": "B",
        "text": "Three separate properties with one data stream each"
      },
      {
        "letter": "C",
        "text": "One property with one combined data stream"
      },
      {
        "letter": "D",
        "text": "Three separate accounts linked via BigQuery"
      }
    ],
    "correct": "A",
    "section": "Account Structure, Setup & Governance"
  },
  {
    "id": 4,
    "question": "What must be installed in an iOS or Android mobile app to send data to a Google Analytics 4 property?",
    "options": [
      {
        "letter": "A",
        "text": "Global Site Tag (gtag.js)"
      },
      {
        "letter": "B",
        "text": "Google Tag Manager Web Container"
      },
      {
        "letter": "C",
        "text": "Google Analytics Measurement Protocol"
      },
      {
        "letter": "D",
        "text": "Google Analytics for Firebase SDK"
      }
    ],
    "correct": "D",
    "section": "Account Structure, Setup & Governance"
  },
  {
    "id": 5,
    "question": "Which identifier connects a website's Google Tag to its specific GA4 web data stream?",
    "options": [
      {
        "letter": "A",
        "text": "Tracking ID (UA-XXXXXXX)"
      },
      {
        "letter": "B",
        "text": "Measurement ID (G-XXXXXXX)"
      },
      {
        "letter": "C",
        "text": "Property ID (123456789)"
      },
      {
        "letter": "D",
        "text": "Container ID (GTM-XXXXXX)"
      }
    ],
    "correct": "B",
    "section": "Account Structure, Setup & Governance"
  },
  {
    "id": 6,
    "question": "Which interaction is NOT automatically tracked by Enhanced Measurement on a GA4 web data stream?",
    "options": [
      {
        "letter": "A",
        "text": "Outbound link clicks"
      },
      {
        "letter": "B",
        "text": "Site search queries"
      },
      {
        "letter": "C",
        "text": "Scrolls to 50% of page depth"
      },
      {
        "letter": "D",
        "text": "File downloads"
      }
    ],
    "correct": "C",
    "section": "Account Structure, Setup & Governance"
  },
  {
    "id": 7,
    "question": "A user starts on shop.example.com and completes checkout on pay.seconddomain.com. How do you preserve their single session in GA4?",
    "options": [
      {
        "letter": "A",
        "text": "Configure cross-domain measurement in web stream tag settings"
      },
      {
        "letter": "B",
        "text": "Create two separate GA4 properties and link them"
      },
      {
        "letter": "C",
        "text": "Enable Google Signals in Data Settings"
      },
      {
        "letter": "D",
        "text": "Add both domains to the Referral Exclusion list only"
      }
    ],
    "correct": "A",
    "section": "Account Structure, Setup & Governance"
  },
  {
    "id": 8,
    "question": "Third-party payment gateways are appearing as the top traffic source for purchases in your reports. Which GA4 setting fixes this?",
    "options": [
      {
        "letter": "A",
        "text": "Internal traffic rules"
      },
      {
        "letter": "B",
        "text": "Modify events"
      },
      {
        "letter": "C",
        "text": "Cross-domain measurement"
      },
      {
        "letter": "D",
        "text": "List unwanted referrals"
      }
    ],
    "correct": "D",
    "section": "Account Structure, Setup & Governance"
  },
  {
    "id": 9,
    "question": "You created a Data Filter to exclude internal employee traffic. What happens when you switch its state from Testing to Active?",
    "options": [
      {
        "letter": "A",
        "text": "Historical data is retroactively deleted"
      },
      {
        "letter": "B",
        "text": "Filtered data is permanently excluded from GA4 processing going forward"
      },
      {
        "letter": "C",
        "text": "Filtered data is moved to a separate backup view"
      },
      {
        "letter": "D",
        "text": "The filter only applies to Exploration reports"
      }
    ],
    "correct": "B",
    "section": "Account Structure, Setup & Governance"
  },
  {
    "id": 10,
    "question": "What is the maximum event-level data retention period available in a standard (free) GA4 property?",
    "options": [
      {
        "letter": "A",
        "text": "2 months"
      },
      {
        "letter": "B",
        "text": "12 months"
      },
      {
        "letter": "C",
        "text": "14 months"
      },
      {
        "letter": "D",
        "text": "50 months"
      }
    ],
    "correct": "C",
    "section": "Account Structure, Setup & Governance"
  },
  {
    "id": 11,
    "question": "Which reports are directly affected by the GA4 event-level Data Retention setting?",
    "options": [
      {
        "letter": "A",
        "text": "Explorations and custom funnel reports"
      },
      {
        "letter": "B",
        "text": "All standard acquisition and engagement reports"
      },
      {
        "letter": "C",
        "text": "Google Ads linked conversion reports"
      },
      {
        "letter": "D",
        "text": "BigQuery exported tables"
      }
    ],
    "correct": "A",
    "section": "Account Structure, Setup & Governance"
  },
  {
    "id": 12,
    "question": "A developer accidentally sent customer email addresses in a URL parameter to GA4. Which feature lets you remove that specific parameter data from GA4 servers?",
    "options": [
      {
        "letter": "A",
        "text": "Data Filters"
      },
      {
        "letter": "B",
        "text": "Data Retention"
      },
      {
        "letter": "C",
        "text": "Modify Events"
      },
      {
        "letter": "D",
        "text": "Data Deletion Requests"
      }
    ],
    "correct": "D",
    "section": "Account Structure, Setup & Governance"
  },
  {
    "id": 13,
    "question": "Which GA4 user role allows a team member to create audiences and mark key events, but NOT manage users or edit property-level data streams?",
    "options": [
      {
        "letter": "A",
        "text": "Viewer"
      },
      {
        "letter": "B",
        "text": "Marketer"
      },
      {
        "letter": "C",
        "text": "Analyst"
      },
      {
        "letter": "D",
        "text": "Administrator"
      }
    ],
    "correct": "B",
    "section": "Account Structure, Setup & Governance"
  },
  {
    "id": 14,
    "question": "Which Google Analytics 360 feature combines data from multiple source properties into a single unified property?",
    "options": [
      {
        "letter": "A",
        "text": "Subproperty"
      },
      {
        "letter": "B",
        "text": "Data Stream Merger"
      },
      {
        "letter": "C",
        "text": "Roll-up property"
      },
      {
        "letter": "D",
        "text": "Account Group"
      }
    ],
    "correct": "C",
    "section": "Account Structure, Setup & Governance"
  },
  {
    "id": 15,
    "question": "Which GA4 tool allows you to inspect incoming events, parameters, and user properties in real time from a test browser using Google Tag Assistant?",
    "options": [
      {
        "letter": "A",
        "text": "DebugView"
      },
      {
        "letter": "B",
        "text": "Realtime Overview"
      },
      {
        "letter": "C",
        "text": "Path Exploration"
      },
      {
        "letter": "D",
        "text": "Data Stream Diagnostics"
      }
    ],
    "correct": "A",
    "section": "Account Structure, Setup & Governance"
  },
  {
    "id": 16,
    "question": "Before creating a brand-new custom event in GA4, what should you check first?",
    "options": [
      {
        "letter": "A",
        "text": "Whether the event name exceeds 10 characters"
      },
      {
        "letter": "B",
        "text": "Whether BigQuery export is enabled"
      },
      {
        "letter": "C",
        "text": "Whether Google Signals is turned on"
      },
      {
        "letter": "D",
        "text": "Whether the event is already covered by automatic, enhanced measurement, or recommended events"
      }
    ],
    "correct": "D",
    "section": "Events, Parameters, Key Events & Data Collection"
  },
  {
    "id": 17,
    "question": "Which pair consists exclusively of Automatically Collected Events in GA4?",
    "options": [
      {
        "letter": "A",
        "text": "purchase and add_to_cart"
      },
      {
        "letter": "B",
        "text": "first_visit and session_start"
      },
      {
        "letter": "C",
        "text": "generate_lead and sign_up"
      },
      {
        "letter": "D",
        "text": "login and share"
      }
    ],
    "correct": "B",
    "section": "Events, Parameters, Key Events & Data Collection"
  },
  {
    "id": 18,
    "question": "You send a custom event named 'brochure_download' with a custom parameter called 'brochure_type'. Why does 'brochure_type' not appear as a dimension in your standard reports?",
    "options": [
      {
        "letter": "A",
        "text": "Custom parameters cannot use underscores"
      },
      {
        "letter": "B",
        "text": "Enhanced Measurement is turned off"
      },
      {
        "letter": "C",
        "text": "You have not registered 'brochure_type' as a custom dimension in Admin"
      },
      {
        "letter": "D",
        "text": "Parameters only appear in BigQuery"
      }
    ],
    "correct": "C",
    "section": "Events, Parameters, Key Events & Data Collection"
  },
  {
    "id": 19,
    "question": "Which three scopes are supported when creating Custom Dimensions in GA4?",
    "options": [
      {
        "letter": "A",
        "text": "Event, User, and Item"
      },
      {
        "letter": "B",
        "text": "Session, Hit, and Product"
      },
      {
        "letter": "C",
        "text": "Page, Session, and User"
      },
      {
        "letter": "D",
        "text": "Event, Session, and Campaign"
      }
    ],
    "correct": "A",
    "section": "Events, Parameters, Key Events & Data Collection"
  },
  {
    "id": 20,
    "question": "How can you create a new event called 'thank_you_view' whenever a user visits '/thank-you', without modifying your website's code or Tag Manager?",
    "options": [
      {
        "letter": "A",
        "text": "Enable Enhanced Measurement page rules"
      },
      {
        "letter": "B",
        "text": "Configure Data Import for URLs"
      },
      {
        "letter": "C",
        "text": "Create a new web data stream"
      },
      {
        "letter": "D",
        "text": "Use the Create event feature inside GA4 Admin based on page_view"
      }
    ],
    "correct": "D",
    "section": "Events, Parameters, Key Events & Data Collection"
  },
  {
    "id": 21,
    "question": "In GA4 terminology, what is a 'Key Event'?",
    "options": [
      {
        "letter": "A",
        "text": "Any event fired more than 1,000 times per day"
      },
      {
        "letter": "B",
        "text": "An event that measures an action critical to business success (formerly called a conversion)"
      },
      {
        "letter": "C",
        "text": "An automatically collected page_view event"
      },
      {
        "letter": "D",
        "text": "An event exported exclusively to Looker Studio"
      }
    ],
    "correct": "B",
    "section": "Events, Parameters, Key Events & Data Collection"
  },
  {
    "id": 22,
    "question": "Which event is automatically marked as a Key Event in GA4 and cannot be toggled off?",
    "options": [
      {
        "letter": "A",
        "text": "add_to_cart"
      },
      {
        "letter": "B",
        "text": "begin_checkout"
      },
      {
        "letter": "C",
        "text": "purchase"
      },
      {
        "letter": "D",
        "text": "generate_lead"
      }
    ],
    "correct": "C",
    "section": "Events, Parameters, Key Events & Data Collection"
  },
  {
    "id": 23,
    "question": "A user submits a lead form twice during a single visit. If you want GA4 to count only one Key Event for that visit, which counting method should you choose?",
    "options": [
      {
        "letter": "A",
        "text": "Once per session"
      },
      {
        "letter": "B",
        "text": "Once per event"
      },
      {
        "letter": "C",
        "text": "Once per user"
      },
      {
        "letter": "D",
        "text": "Once per day"
      }
    ],
    "correct": "A",
    "section": "Events, Parameters, Key Events & Data Collection"
  },
  {
    "id": 24,
    "question": "Which recommended event should an ecommerce site implement when a customer clicks to place a product into their shopping basket?",
    "options": [
      {
        "letter": "A",
        "text": "view_item"
      },
      {
        "letter": "B",
        "text": "begin_checkout"
      },
      {
        "letter": "C",
        "text": "select_promotion"
      },
      {
        "letter": "D",
        "text": "add_to_cart"
      }
    ],
    "correct": "D",
    "section": "Events, Parameters, Key Events & Data Collection"
  },
  {
    "id": 25,
    "question": "You want to group users by their permanent membership tier ('Free', 'Silver', 'Gold') across all future sessions. What should you configure?",
    "options": [
      {
        "letter": "A",
        "text": "An event-scoped custom metric"
      },
      {
        "letter": "B",
        "text": "A user property registered as a user-scoped custom dimension"
      },
      {
        "letter": "C",
        "text": "A session-scoped UTM parameter"
      },
      {
        "letter": "D",
        "text": "A standard demographic filter"
      }
    ],
    "correct": "B",
    "section": "Events, Parameters, Key Events & Data Collection"
  },
  {
    "id": 26,
    "question": "A retail chain wants to send in-store point-of-sale (POS) purchase events directly from its backend servers to GA4. Which feature enables this?",
    "options": [
      {
        "letter": "A",
        "text": "Google Tag Manager Web Container"
      },
      {
        "letter": "B",
        "text": "Enhanced Measurement"
      },
      {
        "letter": "C",
        "text": "Measurement Protocol"
      },
      {
        "letter": "D",
        "text": "Google Search Console Link"
      }
    ],
    "correct": "C",
    "section": "Events, Parameters, Key Events & Data Collection"
  },
  {
    "id": 27,
    "question": "You want to upload cost data from non-Google advertising platforms (such as Meta or LinkedIn) via CSV/SFTP into GA4. Which feature should you use?",
    "options": [
      {
        "letter": "A",
        "text": "Data Import"
      },
      {
        "letter": "B",
        "text": "Measurement Protocol"
      },
      {
        "letter": "C",
        "text": "BigQuery Link"
      },
      {
        "letter": "D",
        "text": "Auto-tagging"
      }
    ],
    "correct": "A",
    "section": "Events, Parameters, Key Events & Data Collection"
  },
  {
    "id": 28,
    "question": "Which statement accurately explains the difference between a Dimension and a Metric in GA4?",
    "options": [
      {
        "letter": "A",
        "text": "Dimensions are always numbers; Metrics are always text"
      },
      {
        "letter": "B",
        "text": "Dimensions only exist in Explorations; Metrics only exist in Standard Reports"
      },
      {
        "letter": "C",
        "text": "Metrics define user identity; Dimensions define revenue"
      },
      {
        "letter": "D",
        "text": "Dimensions are descriptive attributes; Metrics are quantitative measurements"
      }
    ],
    "correct": "D",
    "section": "Standard Reports, Metrics & Reporting Identity"
  },
  {
    "id": 29,
    "question": "Which standard report answers: 'Which marketing channels originally brought users to my website for the very first time?'",
    "options": [
      {
        "letter": "A",
        "text": "Traffic acquisition report"
      },
      {
        "letter": "B",
        "text": "User acquisition report"
      },
      {
        "letter": "C",
        "text": "Landing page report"
      },
      {
        "letter": "D",
        "text": "Retention report"
      }
    ],
    "correct": "B",
    "section": "Standard Reports, Metrics & Reporting Identity"
  },
  {
    "id": 30,
    "question": "A returning customer originally found your site via Organic Search last month, then clicked an Email link today to make a purchase. Which channel gets credit for today's session in the Traffic acquisition report?",
    "options": [
      {
        "letter": "A",
        "text": "Organic Search"
      },
      {
        "letter": "B",
        "text": "Direct"
      },
      {
        "letter": "C",
        "text": "Email"
      },
      {
        "letter": "D",
        "text": "Referral"
      }
    ],
    "correct": "C",
    "section": "Standard Reports, Metrics & Reporting Identity"
  },
  {
    "id": 31,
    "question": "Which of the following does NOT qualify a session as an 'Engaged session' in GA4?",
    "options": [
      {
        "letter": "A",
        "text": "The user loads one page, scrolls slightly, and leaves after 5 seconds without a key event"
      },
      {
        "letter": "B",
        "text": "The session lasts longer than 10 seconds"
      },
      {
        "letter": "C",
        "text": "The user triggers a Key Event"
      },
      {
        "letter": "D",
        "text": "The user views 2 or more pages or screens"
      }
    ],
    "correct": "A",
    "section": "Standard Reports, Metrics & Reporting Identity"
  },
  {
    "id": 32,
    "question": "In GA4, how is Bounce Rate calculated?",
    "options": [
      {
        "letter": "A",
        "text": "Percentage of single-page sessions regardless of duration"
      },
      {
        "letter": "B",
        "text": "Percentage of users who leave within 30 seconds"
      },
      {
        "letter": "C",
        "text": "Percentage of sessions with zero scroll events"
      },
      {
        "letter": "D",
        "text": "The inverse of Engagement Rate (percentage of sessions that were not engaged)"
      }
    ],
    "correct": "D",
    "section": "Standard Reports, Metrics & Reporting Identity"
  },
  {
    "id": 33,
    "question": "What is the primary user metric displayed as 'Users' across most standard GA4 reports?",
    "options": [
      {
        "letter": "A",
        "text": "Total Users"
      },
      {
        "letter": "B",
        "text": "Active Users"
      },
      {
        "letter": "C",
        "text": "New Users"
      },
      {
        "letter": "D",
        "text": "Returning Users"
      }
    ],
    "correct": "B",
    "section": "Standard Reports, Metrics & Reporting Identity"
  },
  {
    "id": 34,
    "question": "What time window of activity is displayed in the GA4 Realtime report?",
    "options": [
      {
        "letter": "A",
        "text": "The last 5 minutes"
      },
      {
        "letter": "B",
        "text": "The last 15 minutes"
      },
      {
        "letter": "C",
        "text": "The last 30 minutes"
      },
      {
        "letter": "D",
        "text": "The last 24 hours"
      }
    ],
    "correct": "C",
    "section": "Standard Reports, Metrics & Reporting Identity"
  },
  {
    "id": 35,
    "question": "You want to see which specific URLs users enter your website on most frequently. Which Engagement report is best?",
    "options": [
      {
        "letter": "A",
        "text": "Landing page report"
      },
      {
        "letter": "B",
        "text": "Events report"
      },
      {
        "letter": "C",
        "text": "Conversions report"
      },
      {
        "letter": "D",
        "text": "Overview report"
      }
    ],
    "correct": "A",
    "section": "Standard Reports, Metrics & Reporting Identity"
  },
  {
    "id": 36,
    "question": "In a standard GA4 report, you want to evaluate mobile traffic side-by-side against desktop traffic without leaving the report. Which feature should you use?",
    "options": [
      {
        "letter": "A",
        "text": "Data Filters"
      },
      {
        "letter": "B",
        "text": "Audiences"
      },
      {
        "letter": "C",
        "text": "Segments"
      },
      {
        "letter": "D",
        "text": "Comparisons"
      }
    ],
    "correct": "D",
    "section": "Standard Reports, Metrics & Reporting Identity"
  },
  {
    "id": 37,
    "question": "Where in GA4 can an Editor or Administrator customize the left-hand reporting navigation menu and edit standard report collections?",
    "options": [
      {
        "letter": "A",
        "text": "Admin > Data Streams"
      },
      {
        "letter": "B",
        "text": "Reports Library"
      },
      {
        "letter": "C",
        "text": "Explore > Free-form"
      },
      {
        "letter": "D",
        "text": "Advertising Workspace"
      }
    ],
    "correct": "B",
    "section": "Standard Reports, Metrics & Reporting Identity"
  },
  {
    "id": 38,
    "question": "In GA4's 'Blended' Reporting Identity, what is the exact order of methods used to identify users across devices?",
    "options": [
      {
        "letter": "A",
        "text": "Device ID > User-ID > Google Signals > Modeling"
      },
      {
        "letter": "B",
        "text": "Google Signals > User-ID > Device ID > Modeling"
      },
      {
        "letter": "C",
        "text": "User-ID > Google Signals > Device ID > Modeling"
      },
      {
        "letter": "D",
        "text": "Modeling > User-ID > Device ID > Google Signals"
      }
    ],
    "correct": "C",
    "section": "Standard Reports, Metrics & Reporting Identity"
  },
  {
    "id": 39,
    "question": "You see an orange warning triangle on a GA4 report stating that 'Data thresholding' has been applied. Why did this happen?",
    "options": [
      {
        "letter": "A",
        "text": "GA4 withheld low-count rows to prevent identifying individual users when Google Signals or demographic data is included"
      },
      {
        "letter": "B",
        "text": "Your property exceeded the 10-million-event Exploration limit"
      },
      {
        "letter": "C",
        "text": "Your Google Tag failed to fire on mobile browsers"
      },
      {
        "letter": "D",
        "text": "Data retention expired for dates older than 2 months"
      }
    ],
    "correct": "A",
    "section": "Standard Reports, Metrics & Reporting Identity"
  },
  {
    "id": 40,
    "question": "Which feature in GA4 automatically detects unexpected spikes or drops in metrics and lets you set custom alerts?",
    "options": [
      {
        "letter": "A",
        "text": "DebugView"
      },
      {
        "letter": "B",
        "text": "Predictive Audiences"
      },
      {
        "letter": "C",
        "text": "Data Quality Monitor"
      },
      {
        "letter": "D",
        "text": "Analytics Intelligence (Insights)"
      }
    ],
    "correct": "D",
    "section": "Standard Reports, Metrics & Reporting Identity"
  },
  {
    "id": 41,
    "question": "Which standard report section helps you analyze how well your website or app brings users back over time after their first visit?",
    "options": [
      {
        "letter": "A",
        "text": "Acquisition"
      },
      {
        "letter": "B",
        "text": "Retention"
      },
      {
        "letter": "C",
        "text": "Monetization"
      },
      {
        "letter": "D",
        "text": "Tech details"
      }
    ],
    "correct": "B",
    "section": "Standard Reports, Metrics & Reporting Identity"
  },
  {
    "id": 42,
    "question": "Which GA4 report displays revenue from ecommerce purchases, in-app purchases, and publisher ads?",
    "options": [
      {
        "letter": "A",
        "text": "Traffic acquisition"
      },
      {
        "letter": "B",
        "text": "User attributes"
      },
      {
        "letter": "C",
        "text": "Monetization overview"
      },
      {
        "letter": "D",
        "text": "Pages and screens"
      }
    ],
    "correct": "C",
    "section": "Standard Reports, Metrics & Reporting Identity"
  },
  {
    "id": 43,
    "question": "What happens to a standard GA4 report when you add a secondary dimension to its data table?",
    "options": [
      {
        "letter": "A",
        "text": "It breaks down each row of the primary dimension by an additional attribute"
      },
      {
        "letter": "B",
        "text": "It permanently deletes the primary dimension"
      },
      {
        "letter": "C",
        "text": "It converts the report into a Funnel exploration"
      },
      {
        "letter": "D",
        "text": "It removes data thresholding from the table"
      }
    ],
    "correct": "A",
    "section": "Standard Reports, Metrics & Reporting Identity"
  },
  {
    "id": 44,
    "question": "Which Exploration technique is best for visualizing the exact steps users take through a checkout process and identifying where they drop off?",
    "options": [
      {
        "letter": "A",
        "text": "Cohort exploration"
      },
      {
        "letter": "B",
        "text": "Segment overlap"
      },
      {
        "letter": "C",
        "text": "User lifetime"
      },
      {
        "letter": "D",
        "text": "Funnel exploration"
      }
    ],
    "correct": "D",
    "section": "Explorations & Advanced Analysis"
  },
  {
    "id": 45,
    "question": "In a Funnel exploration, what is the difference between a 'Closed funnel' and an 'Open funnel'?",
    "options": [
      {
        "letter": "A",
        "text": "Closed funnels only track mobile users; Open funnels track all devices"
      },
      {
        "letter": "B",
        "text": "Closed funnels require users to enter at Step 1; Open funnels allow users to enter at any step"
      },
      {
        "letter": "C",
        "text": "Closed funnels exclude returning users; Open funnels include them"
      },
      {
        "letter": "D",
        "text": "Closed funnels cannot be segmented; Open funnels can"
      }
    ],
    "correct": "B",
    "section": "Explorations & Advanced Analysis"
  },
  {
    "id": 46,
    "question": "You want to discover what pages or events users commonly trigger right BEFORE they encounter an error page. Which Exploration feature should you use?",
    "options": [
      {
        "letter": "A",
        "text": "Free-form pivot table"
      },
      {
        "letter": "B",
        "text": "Cohort exploration"
      },
      {
        "letter": "C",
        "text": "Path exploration starting from an ending point (reverse pathing)"
      },
      {
        "letter": "D",
        "text": "Segment overlap"
      }
    ],
    "correct": "C",
    "section": "Explorations & Advanced Analysis"
  },
  {
    "id": 47,
    "question": "Which Exploration technique lets you create a Venn diagram to see how up to three user segments intersect?",
    "options": [
      {
        "letter": "A",
        "text": "Segment overlap"
      },
      {
        "letter": "B",
        "text": "Funnel exploration"
      },
      {
        "letter": "C",
        "text": "Path exploration"
      },
      {
        "letter": "D",
        "text": "User lifetime"
      }
    ],
    "correct": "A",
    "section": "Explorations & Advanced Analysis"
  },
  {
    "id": 48,
    "question": "Which Exploration technique is most flexible for building custom cross-tabulations, pivot tables, bar charts, and scatter plots?",
    "options": [
      {
        "letter": "A",
        "text": "Path exploration"
      },
      {
        "letter": "B",
        "text": "Cohort exploration"
      },
      {
        "letter": "C",
        "text": "User lifetime"
      },
      {
        "letter": "D",
        "text": "Free-form exploration"
      }
    ],
    "correct": "D",
    "section": "Explorations & Advanced Analysis"
  },
  {
    "id": 49,
    "question": "You want to group users who signed up during a Diwali promotion week and measure how many of them return to purchase over the next four weeks. Which Exploration fits best?",
    "options": [
      {
        "letter": "A",
        "text": "Segment overlap"
      },
      {
        "letter": "B",
        "text": "Cohort exploration"
      },
      {
        "letter": "C",
        "text": "Funnel exploration"
      },
      {
        "letter": "D",
        "text": "Path exploration"
      }
    ],
    "correct": "B",
    "section": "Explorations & Advanced Analysis"
  },
  {
    "id": 50,
    "question": "Which Exploration technique shows the cumulative revenue and engagement of users from their acquisition date through their entire history with your business?",
    "options": [
      {
        "letter": "A",
        "text": "Cohort exploration"
      },
      {
        "letter": "B",
        "text": "Free-form exploration"
      },
      {
        "letter": "C",
        "text": "User lifetime"
      },
      {
        "letter": "D",
        "text": "Funnel exploration"
      }
    ],
    "correct": "C",
    "section": "Explorations & Advanced Analysis"
  },
  {
    "id": 51,
    "question": "What is a key difference between Segments (in Explorations) and Audiences (in Admin) in GA4?",
    "options": [
      {
        "letter": "A",
        "text": "Segments are retroactive and only used in Explorations; Audiences are forward-looking and can be exported to Google Ads"
      },
      {
        "letter": "B",
        "text": "Segments are exported to Google Ads; Audiences only work in Explorations"
      },
      {
        "letter": "C",
        "text": "Segments require BigQuery; Audiences require Firebase"
      },
      {
        "letter": "D",
        "text": "Segments can only filter by country; Audiences can filter by events"
      }
    ],
    "correct": "A",
    "section": "Explorations & Advanced Analysis"
  },
  {
    "id": 52,
    "question": "Which three types of Segments can you build inside GA4 Explorations?",
    "options": [
      {
        "letter": "A",
        "text": "Account, Property, and Stream segments"
      },
      {
        "letter": "B",
        "text": "Device, Channel, and Geography segments"
      },
      {
        "letter": "C",
        "text": "New, Returning, and Churned segments"
      },
      {
        "letter": "D",
        "text": "User, Session, and Event segments"
      }
    ],
    "correct": "D",
    "section": "Explorations & Advanced Analysis"
  },
  {
    "id": 53,
    "question": "Why might a complex Exploration on a standard GA4 property display a yellow 'Sampled data' shield icon?",
    "options": [
      {
        "letter": "A",
        "text": "Google Signals is disabled on the property"
      },
      {
        "letter": "B",
        "text": "The query exceeds the 10-million-event quota for ad-hoc Explorations on standard properties"
      },
      {
        "letter": "C",
        "text": "A Data Filter is still in Testing mode"
      },
      {
        "letter": "D",
        "text": "The website is missing Consent Mode v2"
      }
    ],
    "correct": "B",
    "section": "Explorations & Advanced Analysis"
  },
  {
    "id": 54,
    "question": "What does an 'Audience Trigger' do in Google Analytics 4?",
    "options": [
      {
        "letter": "A",
        "text": "Automatically pauses Google Ads campaigns when an audience shrinks"
      },
      {
        "letter": "B",
        "text": "Deletes user data once membership duration expires"
      },
      {
        "letter": "C",
        "text": "Fires a new GA4 event automatically whenever a user meets the criteria to join an audience"
      },
      {
        "letter": "D",
        "text": "Sends an email alert to the property Administrator"
      }
    ],
    "correct": "C",
    "section": "Audiences, Predictive Metrics & Privacy / Consent Mode"
  },
  {
    "id": 55,
    "question": "Which three Predictive Metrics can GA4 generate using machine learning for eligible properties?",
    "options": [
      {
        "letter": "A",
        "text": "Purchase probability, Churn probability, and Predicted revenue"
      },
      {
        "letter": "B",
        "text": "Bounce probability, Click-through rate, and Ad spend"
      },
      {
        "letter": "C",
        "text": "Scroll probability, Session length, and Page load time"
      },
      {
        "letter": "D",
        "text": "Organic rank, Brand lift, and Viewability"
      }
    ],
    "correct": "A",
    "section": "Audiences, Predictive Metrics & Privacy / Consent Mode"
  },
  {
    "id": 56,
    "question": "Why might the 'Likely 7-day purchasers' Predictive Audience be marked as 'Not eligible to use' in a brand-new GA4 property?",
    "options": [
      {
        "letter": "A",
        "text": "Predictive audiences require a paid GA360 subscription"
      },
      {
        "letter": "B",
        "text": "The property is not linked to Google Search Console"
      },
      {
        "letter": "C",
        "text": "The website has not enabled Enhanced Measurement"
      },
      {
        "letter": "D",
        "text": "The property has not met the minimum required volume of positive and negative purchase examples over 28 days"
      }
    ],
    "correct": "D",
    "section": "Audiences, Predictive Metrics & Privacy / Consent Mode"
  },
  {
    "id": 57,
    "question": "What is the maximum membership duration you can set for a GA4 audience?",
    "options": [
      {
        "letter": "A",
        "text": "90 days"
      },
      {
        "letter": "B",
        "text": "540 days"
      },
      {
        "letter": "C",
        "text": "365 days"
      },
      {
        "letter": "D",
        "text": "30 days"
      }
    ],
    "correct": "B",
    "section": "Audiences, Predictive Metrics & Privacy / Consent Mode"
  },
  {
    "id": 58,
    "question": "What primary reporting benefit does activating Google Signals provide inside GA4?",
    "options": [
      {
        "letter": "A",
        "text": "Removes all data sampling from Explorations"
      },
      {
        "letter": "B",
        "text": "Increases event data retention to 50 months"
      },
      {
        "letter": "C",
        "text": "Provides demographics, interests, and cross-device insights for signed-in Google users with Ads Personalization enabled"
      },
      {
        "letter": "D",
        "text": "Automatically tags all email campaigns with UTM parameters"
      }
    ],
    "correct": "C",
    "section": "Audiences, Predictive Metrics & Privacy / Consent Mode"
  },
  {
    "id": 59,
    "question": "What is the primary purpose of Google Consent Mode v2 in GA4?",
    "options": [
      {
        "letter": "A",
        "text": "To communicate user consent choices to Google tags so they adjust storage behavior and enable conversion and behavioral modeling"
      },
      {
        "letter": "B",
        "text": "To replace the need for a cookie consent banner on websites"
      },
      {
        "letter": "C",
        "text": "To block all traffic from European Union countries"
      },
      {
        "letter": "D",
        "text": "To encrypt BigQuery tables at rest"
      }
    ],
    "correct": "A",
    "section": "Audiences, Predictive Metrics & Privacy / Consent Mode"
  },
  {
    "id": 60,
    "question": "Which Consent Mode parameter specifically controls whether advertising data from your Google tag can be used in Google Ads?",
    "options": [
      {
        "letter": "A",
        "text": "analytics_storage"
      },
      {
        "letter": "B",
        "text": "functionality_storage"
      },
      {
        "letter": "C",
        "text": "security_storage"
      },
      {
        "letter": "D",
        "text": "ad_storage"
      }
    ],
    "correct": "D",
    "section": "Audiences, Predictive Metrics & Privacy / Consent Mode"
  },
  {
    "id": 61,
    "question": "When visitors decline analytics cookies on a site using Consent Mode, how does GA4 estimate missing user and session metrics?",
    "options": [
      {
        "letter": "A",
        "text": "By reading third-party browser cookies"
      },
      {
        "letter": "B",
        "text": "By using machine learning behavioral modeling trained on similar consented users"
      },
      {
        "letter": "C",
        "text": "By copying numbers from Google Search Console"
      },
      {
        "letter": "D",
        "text": "By doubling the count of consented users"
      }
    ],
    "correct": "B",
    "section": "Audiences, Predictive Metrics & Privacy / Consent Mode"
  },
  {
    "id": 62,
    "question": "How does GA4 handle user IP addresses by default?",
    "options": [
      {
        "letter": "A",
        "text": "It stores full IP addresses for 14 months"
      },
      {
        "letter": "B",
        "text": "It stores IP addresses only for mobile app streams"
      },
      {
        "letter": "C",
        "text": "It does not log or store IP addresses"
      },
      {
        "letter": "D",
        "text": "It requires manual IP anonymization code in gtag.js"
      }
    ],
    "correct": "C",
    "section": "Audiences, Predictive Metrics & Privacy / Consent Mode"
  },
  {
    "id": 63,
    "question": "What is the default attribution model for GA4 properties?",
    "options": [
      {
        "letter": "A",
        "text": "Data-driven attribution"
      },
      {
        "letter": "B",
        "text": "First-click attribution"
      },
      {
        "letter": "C",
        "text": "Linear attribution"
      },
      {
        "letter": "D",
        "text": "Time-decay attribution"
      }
    ],
    "correct": "A",
    "section": "Attribution & Product Integrations"
  },
  {
    "id": 64,
    "question": "Which set of attribution models is currently supported in GA4 Attribution Settings?",
    "options": [
      {
        "letter": "A",
        "text": "First click, Linear, Time decay, and Position-based"
      },
      {
        "letter": "B",
        "text": "Last click and First click only"
      },
      {
        "letter": "C",
        "text": "Linear and Data-driven only"
      },
      {
        "letter": "D",
        "text": "Data-driven and Paid & organic last click (plus Google paid channels last click)"
      }
    ],
    "correct": "D",
    "section": "Attribution & Product Integrations"
  },
  {
    "id": 65,
    "question": "You want to see how credit for Key Events shifts when switching between Data-driven attribution and Paid & organic last click. Which report in the Advertising workspace should you open?",
    "options": [
      {
        "letter": "A",
        "text": "All channels report"
      },
      {
        "letter": "B",
        "text": "Attribution models (Model comparison) report"
      },
      {
        "letter": "C",
        "text": "Attribution paths report"
      },
      {
        "letter": "D",
        "text": "Google Ads campaigns report"
      }
    ],
    "correct": "B",
    "section": "Attribution & Product Integrations"
  },
  {
    "id": 66,
    "question": "Which report in the Advertising workspace visualizes Early, Mid, and Late touchpoints along a customer's journey to a Key Event?",
    "options": [
      {
        "letter": "A",
        "text": "Model comparison report"
      },
      {
        "letter": "B",
        "text": "Traffic acquisition report"
      },
      {
        "letter": "C",
        "text": "Attribution paths report"
      },
      {
        "letter": "D",
        "text": "Funnel exploration"
      }
    ],
    "correct": "C",
    "section": "Attribution & Product Integrations"
  },
  {
    "id": 67,
    "question": "In GA4 Attribution Settings, what does the 'Key event lookback window' control?",
    "options": [
      {
        "letter": "A",
        "text": "How far back in time a touchpoint is eligible to receive attribution credit for a Key Event"
      },
      {
        "letter": "B",
        "text": "How long event data is stored in Explorations"
      },
      {
        "letter": "C",
        "text": "How many days a user stays in a remarketing audience"
      },
      {
        "letter": "D",
        "text": "How frequently data is exported to BigQuery"
      }
    ],
    "correct": "A",
    "section": "Attribution & Product Integrations"
  },
  {
    "id": 68,
    "question": "Which of the following is a direct benefit of linking your GA4 property with Google Ads?",
    "options": [
      {
        "letter": "A",
        "text": "Increasing standard GA4 data retention to 50 months"
      },
      {
        "letter": "B",
        "text": "Accessing organic Google Search query rankings"
      },
      {
        "letter": "C",
        "text": "Eliminating the need for a Measurement ID"
      },
      {
        "letter": "D",
        "text": "Exporting GA4 audiences to Google Ads for remarketing and importing GA4 Key Events as Google Ads conversions"
      }
    ],
    "correct": "D",
    "section": "Attribution & Product Integrations"
  },
  {
    "id": 69,
    "question": "You are running Google Ads campaigns and want campaign, ad group, and keyword data to flow accurately into GA4 with minimal manual effort. What should you enable in Google Ads?",
    "options": [
      {
        "letter": "A",
        "text": "Manual UTM tagging"
      },
      {
        "letter": "B",
        "text": "Auto-tagging (gclid)"
      },
      {
        "letter": "C",
        "text": "Data Import"
      },
      {
        "letter": "D",
        "text": "Measurement Protocol"
      }
    ],
    "correct": "B",
    "section": "Attribution & Product Integrations"
  },
  {
    "id": 70,
    "question": "Which three UTM parameters are most essential when manually tagging an email newsletter or social media campaign for GA4?",
    "options": [
      {
        "letter": "A",
        "text": "utm_id, utm_term, and utm_content"
      },
      {
        "letter": "B",
        "text": "utm_channel, utm_group, and utm_click"
      },
      {
        "letter": "C",
        "text": "utm_source, utm_medium, and utm_campaign"
      },
      {
        "letter": "D",
        "text": "utm_network, utm_device, and utm_page"
      }
    ],
    "correct": "C",
    "section": "Attribution & Product Integrations"
  },
  {
    "id": 71,
    "question": "What new data becomes available inside GA4 after linking your property with Google Search Console?",
    "options": [
      {
        "letter": "A",
        "text": "Organic Google Search queries, impressions, clicks, and average search position"
      },
      {
        "letter": "B",
        "text": "Paid Google Ads keyword bids and Quality Score"
      },
      {
        "letter": "C",
        "text": "Social media follower counts and shares"
      },
      {
        "letter": "D",
        "text": "Server-side POS transaction logs"
      }
    ],
    "correct": "A",
    "section": "Attribution & Product Integrations"
  },
  {
    "id": 72,
    "question": "Why do analysts link a standard GA4 property to Google BigQuery?",
    "options": [
      {
        "letter": "A",
        "text": "To automatically create Google Ads campaigns"
      },
      {
        "letter": "B",
        "text": "To bypass Google Consent Mode requirements"
      },
      {
        "letter": "C",
        "text": "To customize the GA4 left-hand navigation menu"
      },
      {
        "letter": "D",
        "text": "To export raw, unsampled event-level data for custom SQL queries and joining with external datasets"
      }
    ],
    "correct": "D",
    "section": "Attribution & Product Integrations"
  },
  {
    "id": 73,
    "question": "Which export frequency options are available when configuring the GA4 BigQuery Link?",
    "options": [
      {
        "letter": "A",
        "text": "Hourly and Weekly"
      },
      {
        "letter": "B",
        "text": "Daily and Streaming"
      },
      {
        "letter": "C",
        "text": "Monthly and Real-time"
      },
      {
        "letter": "D",
        "text": "Weekly and On-demand"
      }
    ],
    "correct": "B",
    "section": "Attribution & Product Integrations"
  },
  {
    "id": 74,
    "question": "Which free Google tool connects directly to GA4 to build interactive, shareable visual dashboards combining GA4 with Google Ads and Google Sheets?",
    "options": [
      {
        "letter": "A",
        "text": "Google Tag Manager"
      },
      {
        "letter": "B",
        "text": "Google Optimize"
      },
      {
        "letter": "C",
        "text": "Looker Studio"
      },
      {
        "letter": "D",
        "text": "Google Search Console"
      }
    ],
    "correct": "C",
    "section": "Attribution & Product Integrations"
  },
  {
    "id": 75,
    "question": "A developer needs to programmatically pull aggregated GA4 report data into an internal company portal every morning. Which API should they use?",
    "options": [
      {
        "letter": "A",
        "text": "Google Analytics Data API"
      },
      {
        "letter": "B",
        "text": "Measurement Protocol API"
      },
      {
        "letter": "C",
        "text": "Google Analytics Admin API"
      },
      {
        "letter": "D",
        "text": "User Deletion API"
      }
    ],
    "correct": "A",
    "section": "Attribution & Product Integrations"
  }
];
