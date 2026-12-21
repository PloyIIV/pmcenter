import {
  CTA_SECTION_COPY, DOWNLOAD_APPS, ECOSYSTEM_BENEFITS_COPY, FAQ_ITEMS, MASONRY_ITEMS,
  PLATFORM_CARDS, PLATFORM_CATEGORIES, WORKFLOW_SCENARIOS, WORKFLOW_SECTION_COPY,
  type FaqItem, type MasonryCardItem, type PlatformCategoryMeta, type PlatformFeatureCard,
  type PlatformKey, type WorkflowScenario, type WorkflowStep,
} from '../data/ecosystemData';
import type { Locale } from './locale';

type FeatureCopy = Pick<PlatformFeatureCard, 'categoryLabel' | 'title' | 'summary'> & {
  details: Pick<PlatformFeatureCard['details'], 'overview' | 'keyBenefits'> & {
    workflowSteps: Partial<Record<string, { actor: string; description: string }>>;
  };
};
type ScenarioCopy = Pick<WorkflowScenario, 'title' | 'summary' | 'stageTitle' | 'stageDescription'> & {
  steps: Partial<Record<PlatformKey, Pick<WorkflowStep, 'title' | 'description'> & { appLabel?: string }>>;
};

const cards: Partial<Record<string, FeatureCopy>> = {
  "pm-1": {
    "categoryLabel": "Property records",
    "title": "Unit and resident records in one place",
    "summary": "Manage unit details, co-owner records, access permissions, and change history.",
    "details": {
      "overview": "Property management teams can store and look up residents, units, and access permissions in a central web dashboard.",
      "workflowSteps": {
        "1": {
          "actor": "Property manager",
          "description": "Import and update unit and resident records in PMCENTER."
        },
        "2": {
          "actor": "Automatic sync",
          "description": "Set access permissions for residents in JEAB and staff in JNITI."
        },
        "3": {
          "actor": "Property management office",
          "description": "Review change history and property-wide reports."
        }
      },
      "keyBenefits": [
        "Reduce duplicate files and spreadsheets.",
        "Protect personal data with role-based access.",
        "Support condominiums and housing estates."
      ]
    }
  },
  "pm-2": {
    "categoryLabel": "Billing and announcements",
    "title": "Send announcements and bills directly to residents",
    "summary": "Prepare property announcements and unit-level common area fee bills.",
    "details": {
      "overview": "Publish announcements and bills from the web dashboard straight to residents' phones instead of relying on notice boards and paper invoices.",
      "workflowSteps": {
        "1": {
          "actor": "PMCENTER WebApp",
          "description": "Prepare property announcements and unit-level bills."
        },
        "2": {
          "actor": "JNITI MobileApp",
          "description": "Post urgent updates from the field, such as temporary water or power interruptions."
        },
        "3": {
          "actor": "JEAB MobileApp",
          "description": "Read notices and copy the bank account number in one tap to pay a bill."
        }
      },
      "keyBenefits": [
        "Cut paper and delivery costs.",
        "Track communications to residents.",
        "Help residents stay on top of bills and avoid transfer errors."
      ]
    }
  },
  "pm-3": {
    "categoryLabel": "Service requests",
    "title": "Track maintenance and service tickets",
    "summary": "Review resident ticket history to improve property management service.",
    "details": {
      "overview": "Replace requests that can get lost in chat with tickets that show status, response times, and work history.",
      "workflowSteps": {
        "1": {
          "actor": "JEAB MobileApp",
          "description": "Residents submit maintenance requests or questions from the app."
        },
        "2": {
          "actor": "JNITI MobileApp",
          "description": "Staff accept requests, inspect the issue, and update progress."
        },
        "3": {
          "actor": "PMCENTER WebApp",
          "description": "Managers review ticket status and resolution history."
        }
      },
      "keyBenefits": [
        "Keep requests from falling through the cracks between shifts.",
        "Give management and committee members a shared view of progress.",
        "Keep a record of maintenance work."
      ]
    }
  },
  "pm-4": {
    "categoryLabel": "Security and visitors",
    "title": "Review visitor logs and e-Stamp records",
    "summary": "Keep entry and exit records from security checkpoints for later review.",
    "details": {
      "overview": "The property management office can review visitor reports and e-Stamp confirmations for a clear record of visits.",
      "workflowSteps": {
        "1": {
          "actor": "JNITI / JGUARD",
          "description": "Log visitor details and send a visit request to the unit in real time."
        },
        "2": {
          "actor": "JEAB MobileApp",
          "description": "The resident receives an alert and approves the visit with e-Stamp."
        },
        "3": {
          "actor": "PMCENTER WebApp",
          "description": "Keep entry and exit records and summary reports for review."
        }
      },
      "keyBenefits": [
        "Use fewer paper passes and ink stamps.",
        "Give residents more confidence about visitor access.",
        "Look up visitor records when needed."
      ]
    }
  },
  "jn-1": {
    "categoryLabel": "Payment verification",
    "title": "Review and approve bill payments",
    "summary": "Check transfer receipts and approve or reject payments from your phone.",
    "details": {
      "overview": "Property management staff can review payment amounts and residents' transfer receipts in JNITI before approving or rejecting a payment.",
      "workflowSteps": {
        "1": {
          "actor": "Resident (JEAB)",
          "description": "Upload proof of transfer for common area fees or other bills."
        },
        "2": {
          "actor": "Property staff (JNITI)",
          "description": "Review bill details and the receipt, then approve or reject the payment."
        },
        "3": {
          "actor": "Central system (PMCENTER)",
          "description": "Automatically update the unit's payment status in the central records."
        }
      },
      "keyBenefits": [
        "Avoid checking the same receipts across private chats.",
        "Look up past payments by bill reference number.",
        "Sync approved payment status back to the resident app."
      ]
    }
  },
  "jn-2": {
    "categoryLabel": "Maintenance requests",
    "title": "Track issues and accept maintenance jobs",
    "summary": "Review issue details, photos, and property information, then accept the job from your phone.",
    "details": {
      "overview": "Staff can receive residents' maintenance requests and photos, take ownership of a job, and update its status while on site.",
      "workflowSteps": {
        "1": {
          "actor": "Resident (JEAB)",
          "description": "Submit a maintenance ticket with details and photos."
        },
        "2": {
          "actor": "Staff (JNITI)",
          "description": "Open the alert, review attachments and property details, then accept the job for inspection."
        },
        "3": {
          "actor": "Central dashboard (PMCENTER)",
          "description": "Record progress so property managers can follow up."
        }
      },
      "keyBenefits": [
        "Respond to resident issues faster.",
        "Use photos and reference numbers to reduce mix-ups.",
        "Give residents clearer service updates."
      ]
    }
  },
  "jn-3": {
    "categoryLabel": "Announcements",
    "title": "Keep residents informed",
    "summary": "Manage published, pending, and draft notices, and search past announcements.",
    "details": {
      "overview": "Create, search, and publish property announcements from your phone without returning to the office.",
      "workflowSteps": {
        "1": {
          "actor": "Property staff (JNITI)",
          "description": "Create an announcement or open a draft and publish it to residents."
        },
        "2": {
          "actor": "Central system (PMCENTER)",
          "description": "Save the notice and publication time in the property's announcement history."
        },
        "3": {
          "actor": "Resident (JEAB)",
          "description": "Receive an alert and read the announcement."
        }
      },
      "keyBenefits": [
        "See published, pending, and draft notices separately.",
        "Send timely updates to reduce confusion.",
        "Available on iOS and Android."
      ]
    }
  },
  "jn-4": {
    "categoryLabel": "Parcel management",
    "title": "Find, log, and scan parcels",
    "summary": "Search parcels, see what's ready for pickup, and track uncollected items.",
    "details": {
      "overview": "Staff scan and log incoming parcels from their phones. Records sync to the central system and residents are notified automatically.",
      "workflowSteps": {
        "1": {
          "actor": "JNITI MobileApp",
          "description": "Scan or log an incoming parcel against the unit and take a photo."
        },
        "2": {
          "actor": "PMCENTER WebApp",
          "description": "Keep parcel history and track items waiting to be picked up."
        },
        "3": {
          "actor": "JEAB MobileApp",
          "description": "Notify residents on their phones when a parcel is ready to collect."
        }
      },
      "keyBenefits": [
        "Spend less time writing and searching paper logs.",
        "Separate awaiting pickup, collected, and overdue parcels.",
        "Review parcel receipt and handover history."
      ]
    }
  },
  "jn-5": {
    "categoryLabel": "Property operations",
    "title": "Everyday property operations in one app",
    "summary": "Open attendance, leave, parcels, announcements, billing, and service requests from the home screen.",
    "details": {
      "overview": "The JNITI home screen puts six daily tools for property staff and resident service in one place.",
      "workflowSteps": {
        "1": {
          "actor": "JNITI home screen",
          "description": "Choose a property and access the six main tools in one tap."
        },
        "2": {
          "actor": "On-site work",
          "description": "Switch between parcels, announcements, bills, and tickets without opening separate apps."
        },
        "3": {
          "actor": "Central sync",
          "description": "Updates sync with PMCENTER and JEAB."
        }
      },
      "keyBenefits": [
        "Help new staff find their way around faster.",
        "See unit and user counts for the property.",
        "Keep working away from the office."
      ]
    }
  },
  "jn-6": {
    "categoryLabel": "Attendance",
    "title": "Clock in and out with location details",
    "summary": "Log staff attendance with a map that shows distance from the property in real time.",
    "details": {
      "overview": "Use GPS location checks for on-site attendance and review previous clock-ins and clock-outs.",
      "workflowSteps": {
        "1": {
          "actor": "Property staff (JNITI)",
          "description": "Open Attendance and check the property and your position on the map."
        },
        "2": {
          "actor": "Clock in",
          "description": "Record the start time and distance from the property."
        },
        "3": {
          "actor": "Property manager (PMCENTER)",
          "description": "Review staff attendance and leave records."
        }
      },
      "keyBenefits": [
        "Reduce reliance on punch cards and sign-in books.",
        "Verify that staff are at the property.",
        "Review attendance history in one place."
      ]
    }
  },
  "jb-1": {
    "categoryLabel": "Bill notifications",
    "title": "Stay on top of fees, water bills, and payment history",
    "summary": "Check bill amounts, payment status, and receipts from your phone.",
    "details": {
      "overview": "See common area fees, water bills, and other charges in one place, including amounts, payment dates, and past receipts.",
      "workflowSteps": {
        "1": {
          "actor": "PMCENTER WebApp",
          "description": "Property staff issue bills for each unit and send them to residents."
        },
        "2": {
          "actor": "JEAB MobileApp",
          "description": "Residents receive an alert and open the bill details and reference number."
        },
        "3": {
          "actor": "Payment history",
          "description": "Keep transfer receipts and payment statuses in the app."
        }
      },
      "keyBenefits": [
        "Avoid delayed or lost paper bills.",
        "Keep proof of payment available for later reference.",
        "See when property staff approve a payment."
      ]
    }
  },
  "jb-2": {
    "categoryLabel": "Visitor alerts",
    "title": "Review visits and approve entry with e-Stamp",
    "summary": "Get visitor alerts, see license plate photos, and approve visits in the app.",
    "details": {
      "overview": "When a visitor asks to see you, check their photo and license plate details and approve the visit with e-Stamp.",
      "workflowSteps": {
        "1": {
          "actor": "Security checkpoint (JGUARD)",
          "description": "Log visitor information and a license plate photo, then send the request to the unit."
        },
        "2": {
          "actor": "JEAB MobileApp",
          "description": "The resident receives an alert and approves the visit with e-Stamp."
        },
        "3": {
          "actor": "PMCENTER WebApp",
          "description": "Keep a record of entries and exits for security reviews."
        }
      },
      "keyBenefits": [
        "Use less paperwork and help prevent unauthorized visits.",
        "Search visitor records by license plate or purpose.",
        "Protect residents' personal information."
      ]
    }
  },
  "jb-3": {
    "categoryLabel": "Important notices",
    "title": "Get notices about outages and maintenance",
    "summary": "Read announcements, view images, and download PDFs from property management.",
    "details": {
      "overview": "Get property updates about maintenance, water or power interruptions, and other notices. Acknowledge a notice and download any attached PDF.",
      "workflowSteps": {
        "1": {
          "actor": "PMCENTER / JNITI",
          "description": "Property management publishes the notice with images or a PDF."
        },
        "2": {
          "actor": "JEAB MobileApp",
          "description": "Residents receive an alert and can read the full notice."
        },
        "3": {
          "actor": "Download attachments",
          "description": "Open the attachment or save it to your phone."
        }
      },
      "keyBenefits": [
        "Read notices without visiting the building notice board.",
        "View PDF attachments and images.",
        "Find past announcements in the app."
      ]
    }
  },
  "jb-4": {
    "categoryLabel": "Parcel alerts",
    "title": "Get parcel alerts and pick up with a QR code",
    "summary": "See parcel photos, tracking numbers, and carriers, then show your QR code at pickup.",
    "details": {
      "overview": "Receive a phone alert when a parcel arrives, with a photo, carrier details, and a QR code for staff to scan at pickup.",
      "workflowSteps": {
        "1": {
          "actor": "JNITI MobileApp",
          "description": "Staff log the parcel against the unit and take a photo."
        },
        "2": {
          "actor": "JEAB MobileApp",
          "description": "Residents get an alert, view the photo, and open the QR code."
        },
        "3": {
          "actor": "Parcel pickup",
          "description": "Staff scan the QR code to confirm handover."
        }
      },
      "keyBenefits": [
        "Identify your parcel with a photo and carrier details.",
        "Use a QR code for easier, more secure pickup.",
        "See parcels awaiting collection at any time."
      ]
    }
  },
  "jb-5": {
    "categoryLabel": "Condominium and housing estate app",
    "title": "JEAB: Everyday services for residents",
    "summary": "Find announcements, parcels, visitors, billing, maintenance, and community exchanges in one app.",
    "details": {
      "overview": "JEAB helps condominium and housing estate residents stay informed through an app designed for all ages.",
      "workflowSteps": {
        "1": {
          "actor": "Download JEAB",
          "description": "Available for iOS on the App Store and Android on Google Play."
        },
        "2": {
          "actor": "Connect your unit",
          "description": "Get secure access to property information through your property management office."
        },
        "3": {
          "actor": "Use resident services",
          "description": "Check notices, parcels, visitors, bills, maintenance requests, and community activity in one app."
        }
      },
      "keyBenefits": [
        "Use one app instead of checking several channels.",
        "Get real-time alerts about important property updates.",
        "Protect residents' personal information."
      ]
    }
  }
};

const workflows: Partial<Record<string, ScenarioCopy>> = {
  "parcel": {
    "title": "Parcel delivery, including after hours",
    "summary": "Avoid uncollected parcels and missed alerts from delivery to pickup.",
    "stageTitle": "When a parcel arrives for a resident",
    "stageDescription": "Parcel records sync automatically between staff and residents, including after-hours deliveries.",
    "steps": {
      "JNITI": {
        "title": "Staff log the incoming parcel",
        "description": "Staff use their phones to log a parcel against the resident's unit instead of using a paper register."
      },
      "PMCENTER": {
        "title": "The central system stores parcel records",
        "description": "Parcel records sync to the property database so staff can see past and uncollected parcels."
      },
      "JEAB": {
        "title": "The resident gets an alert",
        "description": "Residents can check parcel details and after-hours status as soon as a parcel arrives."
      }
    }
  },
  "security": {
    "title": "Visitor requests and e-Stamp",
    "summary": "Keep a traceable visitor record and reduce reliance on paper passes and stamps.",
    "stageTitle": "When a visitor asks to see a resident",
    "stageDescription": "Verify visitor details and approve entry with an electronic stamp (e-Stamp).",
    "steps": {
      "JNITI": {
        "title": "Staff log the visitor and notify the unit",
        "description": "The visitor request or alert reaches the property management system in real time.",
        "appLabel": "JNITI / Security checkpoint"
      },
      "JEAB": {
        "title": "The resident receives an alert and uses e-Stamp",
        "description": "Residents are notified of a visitor and can approve the visit in the app."
      },
      "PMCENTER": {
        "title": "The system keeps entry and exit records",
        "description": "The property management office can review visitor summary reports for security checks."
      }
    }
  },
  "billing": {
    "title": "Announcements and bills",
    "summary": "Send notices and bills to residents' phones, where they can copy the bank account number to pay.",
    "stageTitle": "When the management office sends a notice or bill",
    "stageDescription": "Deliver updates to every unit without relying on notice boards or paper invoices.",
    "steps": {
      "PMCENTER": {
        "title": "Management prepares notices and bills",
        "description": "Create property announcements and unit-level bills in the web dashboard."
      },
      "JNITI": {
        "title": "Staff post urgent updates from anywhere",
        "description": "Send alerts about issues like temporary utility outages directly from a phone."
      },
      "JEAB": {
        "title": "Residents read notices and copy payment details",
        "description": "Check the amount due and copy the bank account number in one tap to reduce payment errors."
      }
    }
  },
  "service-ticket": {
    "title": "Resident service requests",
    "summary": "Replace messages that can get lost in chat with tickets both sides can track.",
    "stageTitle": "When a resident needs maintenance or help from management",
    "stageDescription": "Organize requests so residents and staff can see how each one is progressing.",
    "steps": {
      "JEAB": {
        "title": "The resident opens a ticket",
        "description": "Send details of a request or maintenance issue to the management office from the app."
      },
      "JNITI": {
        "title": "Property staff review and investigate the request",
        "description": "Staff see new tickets and coordinate the work on site."
      },
      "PMCENTER": {
        "title": "The property manager reviews service history",
        "description": "Review opened and resolved tickets to improve service over time."
      }
    }
  }
};

const faq: Partial<Record<string, Pick<FaqItem, 'question' | 'answer'>>> = {
  "faq-1": {
    "question": "How do PMCENTER, JNITI, and JEAB differ? Do they work together?",
    "answer": "The three platforms are designed to work together, with a separate tool for each role. PMCENTER is a web app for the property management office and administrators. JNITI is a mobile app for on-site property staff. JEAB is a mobile app for residents to receive notices, parcel alerts, bills, and security updates."
  },
  "faq-2": {
    "question": "Which devices and operating systems are supported?",
    "answer": "JEAB and JNITI are available for iOS on the App Store and Android on Google Play. JGUARD is available on Google Play for security work. PMCENTER runs in a standard web browser on a computer or tablet without additional software."
  },
  "faq-3": {
    "question": "What types of properties is the ecosystem designed for?",
    "answer": "It is designed for condominiums, housing estates, residential buildings, and property management companies that want to digitize resident communications, parcel handling, billing notices, and visitor approvals with e-Stamp."
  },
  "faq-4": {
    "question": "How can my property get started?",
    "answer": "Use the demo section below or call the support team at 063-336-0777 to discuss property setup and training for your team."
  }
};

const benefits: Partial<Record<string, Pick<MasonryCardItem, 'title' | 'subtitle'>>> = {
  "m-1": {
    "title": "Manage parcels around the clock",
    "subtitle": "Get an alert as soon as a parcel arrives, including deliveries outside office hours."
  },
  "m-2": {
    "title": "Visitor Alert & e-Stamp",
    "subtitle": "Notify residents when visitors arrive and use electronic stamps instead of paper."
  },
  "m-3": {
    "title": "Stay up to date with property notices",
    "subtitle": "Get property news, maintenance updates, and urgent notices on your phone in real time."
  },
  "m-4": {
    "title": "Check bills and copy payment details in one tap",
    "subtitle": "Reduce transfer errors when paying common area fees and other property charges."
  },
  "m-5": {
    "title": "Keep every service request on track",
    "subtitle": "Residents can submit maintenance tickets directly for staff to review and manage."
  },
  "m-6": {
    "title": "Protect residents' privacy",
    "subtitle": "Handle residents' information carefully without sharing personal data with third parties."
  }
};

const categories: Record<PlatformKey, Pick<PlatformCategoryMeta, 'tagline' | 'description'>> = {
  "PMCENTER": {
    "tagline": "Central property management on the web",
    "description": "A web platform for property management offices and project managers to organize records on a desktop and review their history."
  },
  "JNITI": {
    "tagline": "A mobile app for property staff",
    "description": "Manage on-site work, post updates, and respond to residents from a smartphone without returning to the office."
  },
  "JEAB": {
    "tagline": "A mobile app for residents",
    "description": "Help residents stay informed about important property updates with an app designed for all ages."
  }
};

const roles: Record<PlatformKey, string> = {
  JEAB: 'Mobile app for residents',
  JNITI: 'Mobile app for property staff',
  PMCENTER: 'Central property management platform',
};

const thaiContent = {
  cards: PLATFORM_CARDS,
  categories: PLATFORM_CATEGORIES,
  faq: FAQ_ITEMS,
  benefits: MASONRY_ITEMS,
  workflows: WORKFLOW_SCENARIOS,
  downloads: DOWNLOAD_APPS,
  ctaCopy: CTA_SECTION_COPY,
  benefitsCopy: ECOSYSTEM_BENEFITS_COPY,
  workflowCopy: WORKFLOW_SECTION_COPY,
};

function localizeCards(source: PlatformFeatureCard[]) {
  return source.map((card) => {
    const copy = cards[card.id];
    if (!copy) return card;
    return {
      ...card,
      ...copy,
      details: {
        ...copy.details,
        workflowSteps: card.details.workflowSteps.map((step) => ({
          ...step,
          ...copy.details.workflowSteps[step.step],
        })),
      },
    };
  });
}

const englishContent: typeof thaiContent = {
  cards: {
    PMCENTER: localizeCards(PLATFORM_CARDS.PMCENTER),
    JNITI: localizeCards(PLATFORM_CARDS.JNITI),
    JEAB: localizeCards(PLATFORM_CARDS.JEAB),
  },
  categories: PLATFORM_CATEGORIES.map((item) => ({ ...item, ...categories[item.key] })),
  faq: FAQ_ITEMS.map((item) => ({ ...item, ...faq[item.id] })),
  benefits: MASONRY_ITEMS.map((item) => ({ ...item, ...benefits[item.id] })),
  workflows: WORKFLOW_SCENARIOS.map((scenario) => {
    const copy = workflows[scenario.id];
    if (!copy) return scenario;
    return {
      ...scenario,
      ...copy,
      steps: scenario.steps.map((step) => ({ ...step, ...copy.steps[step.platform] })),
    };
  }),
  downloads: DOWNLOAD_APPS.map((app) => ({ ...app, role: roles[app.platform] })),
  ctaCopy: {
    ...CTA_SECTION_COPY,
    title: 'Download the apps and connect your property',
    description: 'Manage your property and stay connected at home, in your browser or on your phone.',
  },
  benefitsCopy: {
    ...ECOSYSTEM_BENEFITS_COPY,
    title: 'One connected system for your property',
    description: 'Bring property records, on-site work, and resident services together.',
  },
  workflowCopy: {
    ...WORKFLOW_SECTION_COPY,
    title: 'See how the platforms work together',
    description: 'Choose an everyday scenario to see how PMCENTER, JNITI, and JEAB work together.',
  },
};

export const getEcosystemContent = (locale: Locale) => locale === 'en' ? englishContent : thaiContent;
