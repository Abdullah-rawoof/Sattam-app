
'use client';

import { BookOpen, Scale, FileText, Gavel, Landmark } from 'lucide-react';

const ADVOCATES_KEY = 'snk_advocates';
const QUESTIONS_KEY = 'snk_communityQuestions';
const USER_FOLLOWS_KEY = 'snk_userFollows';
const CLIENT_GROUPS_KEY = 'snk_client_groups';


const initialAdvocates = [
  {
    rank: 1,
    name: 'Aarav Sharma',
    avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop',
    expertise: 'Tax Law, Corporate Law',
    points: 1250,
  },
  {
    rank: 2,
    name: 'Priya Singh',
    avatarUrl: 'https://images.unsplash.com/photo-1479936343636-73da5e5cfc72?q=80&w=400&auto=format&fit=crop',
    expertise: 'Rent Law, Property Law',
    points: 1100,
  },
  {
    rank: 3,
    name: 'Rohan Mehta',
    avatarUrl: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=400&auto=format&fit=crop',
    expertise: 'Tax Law, GST',
    points: 980,
  },
  {
    rank: 4,
    name: 'Anjali Gupta',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop',
    expertise: 'Civil Litigation, Rent Law',
    points: 950,
  },
  {
    rank: 5,
    name: 'Vikram Rao',
    avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop',
    expertise: 'Property Law, Consumer Protection',
    points: 820,
  },
];

const initialCommunityQuestions = [
  {
    id: 'q1',
    author: 'Concerned Citizen',
    question: 'My landlord is refusing to return my security deposit after I moved out, even though there are no damages. What can I do?',
    timestamp: '2024-05-20T10:30:00Z',
    imageUrl: 'https://picsum.photos/seed/deposit-issue/300/200',
    answers: [
      {
        id: 'a1',
        author: 'Priya Singh',
        isAdvocate: true,
        answer: 'You should first send a formal written demand letter to your landlord for the return of the security deposit. If they still refuse, you can file a complaint with the Rent Control Court in your city. Make sure you have copies of your rent agreement and proof of rent payments.',
        timestamp: '2024-05-20T12:45:00Z',
        pointsAwarded: 95,
      },
    ],
  },
  {
    id: 'q2',
    author: 'Small Business Owner',
    question: 'I am starting a small online business. Do I need to register for GST right away?',
    timestamp: '2024-05-19T15:00:00Z',
    imageUrl: null,
    answers: [
       {
        id: 'a2',
        author: 'Aarav Sharma',
        isAdvocate: true,
        answer: 'GST registration is mandatory if your aggregate turnover exceeds ₹20 lakh (or ₹10 lakh for certain states) in a financial year. However, if you are making inter-state sales, you need to register for GST regardless of your turnover. It\'s advisable to consult with a tax professional to understand your specific obligations.',
        timestamp: '2024-05-19T18:00:00Z',
        pointsAwarded: null,
      },
       {
        id: 'a3',
        author: 'Rohan Mehta',
        isAdvocate: true,
        answer: 'Adding to what Aarav said, also consider if you are selling on an e-commerce platform. The platform might require you to have a GST number even if your turnover is below the threshold. Check their seller policies.',
        timestamp: '2024-05-20T09:00:00Z',
        pointsAwarded: 80,
      }
    ],
  },
];

const initialClientGroups: Record<string, string[]> = {
    'High-Profile Cases': ['Ravi Kumar'],
    'Corporate Retainers': ['Sunita Devi'],
    'Pro Bono': ['Amit Patel', 'Priya Sharma'],
};


const isServer = typeof window === 'undefined';

const getFromStorage = <T>(key: string, initialValue: T): T => {
    if (isServer) return initialValue;
    try {
        const item = window.localStorage.getItem(key);
        return item ? JSON.parse(item) : initialValue;
    } catch (error) {
        console.error(`Error reading from localStorage key “${key}”:`, error);
        return initialValue;
    }
};

const setToStorage = <T>(key: string, value: T) => {
    if (isServer) return;
    try {
        window.localStorage.setItem(key, JSON.stringify(value));
         // Dispatch a storage event to notify other tabs/windows
        window.dispatchEvent(new Event('storage'));
    } catch (error) {
        console.error(`Error writing to localStorage key “${key}”:`, error);
    }
};

export let advocates = getFromStorage(ADVOCATES_KEY, initialAdvocates);
export let communityQuestions = getFromStorage(QUESTIONS_KEY, initialCommunityQuestions);
export let userFollows = getFromStorage(USER_FOLLOWS_KEY, ['Aarav Sharma', 'Priya Singh']); // Mock initial follows
export let clientGroups = getFromStorage(CLIENT_GROUPS_KEY, initialClientGroups);


if (!isServer) {
    // This makes sure that if the data is not in local storage, we set it.
    if (!localStorage.getItem(ADVOCATES_KEY)) {
        setToStorage(ADVOCATES_KEY, initialAdvocates);
    }
     if (!localStorage.getItem(QUESTIONS_KEY)) {
        setToStorage(QUESTIONS_KEY, initialCommunityQuestions);
    }
    if (!localStorage.getItem(USER_FOLLOWS_KEY)) {
        setToStorage(USER_FOLLOWS_KEY, userFollows);
    }
    if (!localStorage.getItem(CLIENT_GROUPS_KEY)) {
        setToStorage(CLIENT_GROUPS_KEY, initialClientGroups);
    }
}


// Function to give points to an advocate
export const givePointToAdvocate = (advocateName: string, points: number, questionId: string, answerId: string) => {
    let currentAdvocates = getFromStorage(ADVOCATES_KEY, initialAdvocates);
    const advocate = currentAdvocates.find(a => a.name === advocateName);
    if(advocate) {
        advocate.points += points;
        // Re-sort advocates by points to update rank
        currentAdvocates.sort((a, b) => b.points - a.points);
        currentAdvocates.forEach((adv, index) => {
            adv.rank = index + 1;
        });
        setToStorage(ADVOCATES_KEY, currentAdvocates);
        advocates = currentAdvocates;
    }

    let currentQuestions = getFromStorage(QUESTIONS_KEY, initialCommunityQuestions);
    const question = currentQuestions.find(q => q.id === questionId);
    if (question) {
        const answer = question.answers.find(a => a.id === answerId);
        if (answer) {
            answer.pointsAwarded = points;
        }
        setToStorage(QUESTIONS_KEY, currentQuestions);
        communityQuestions = currentQuestions;
    }
}

// Functions to manage user follows
export const followAdvocate = (advocateName: string) => {
  let currentFollows = getFromStorage(USER_FOLLOWS_KEY, []);
  if (!currentFollows.includes(advocateName)) {
    const updatedFollows = [...currentFollows, advocateName];
    setToStorage(USER_FOLLOWS_KEY, updatedFollows);
    userFollows = updatedFollows;
  }
};

export const unfollowAdvocate = (advocateName: string) => {
  let currentFollows = getFromStorage(USER_FOLLOWS_KEY, []);
  const updatedFollows = currentFollows.filter(name => name !== advocateName);
  setToStorage(USER_FOLLOWS_KEY, updatedFollows);
  userFollows = updatedFollows;
};

// Function to add a user to a client group
export const addUserToClientGroup = (userName: string, groupName: string) => {
    let currentGroups = getFromStorage(CLIENT_GROUPS_KEY, initialClientGroups);

    // Remove user from any existing group first
    Object.keys(currentGroups).forEach(group => {
        currentGroups[group] = currentGroups[group].filter(user => user !== userName);
    });

    // Add user to the new group
    if (!currentGroups[groupName]) {
        currentGroups[groupName] = [];
    }
    if (!currentGroups[groupName].includes(userName)) {
        currentGroups[groupName].push(userName);
    }
    
    setToStorage(CLIENT_GROUPS_KEY, currentGroups);
    clientGroups = currentGroups;
};


export const legalDocuments = [
  {
    id: 'rent-agreement',
    title: 'Residential Rent Agreement',
    description: 'A standard template for a residential tenancy agreement between a landlord and a tenant.',
    category: 'Property',
    content: `
RENT AGREEMENT

This Rent Agreement is made and executed on this __ day of _________, 20__ at [City Name] by and between:

[LANDLORD NAME], Son/Daughter/Wife of [FATHER'S NAME], aged about __ years, residing at [LANDLORD'S ADDRESS], hereinafter called the "LANDLORD" of the ONE PART.

AND

[TENANT NAME], Son/Daughter/Wife of [FATHER'S NAME], aged about __ years, residing at [TENANT'S CURRENT ADDRESS], hereinafter called the "TENANT" of the OTHER PART.

... (full document content) ...
`
  },
  {
    id: 'affidavit-general',
    title: 'General Affidavit',
    description: 'A general-purpose affidavit for making a sworn statement of fact.',
    category: 'General',
    content: `
AFFIDAVIT

I, [DEPONENT'S NAME], son/daughter/wife of [FATHER'S NAME], aged about __ years, resident of [ADDRESS], do hereby solemnly affirm and declare as under:

1. That I am the deponent herein and a citizen of India.
2. That I am well conversant with the facts and circumstances of the case and competent to swear this affidavit.
3. That [State the facts to be affirmed in numbered paragraphs].

... (full document content) ...

DEPONENT

VERIFICATION
Verified at [Place] on this __ day of ________, 20__ that the contents of the above affidavit are true and correct to the best of my knowledge and belief and nothing material has been concealed therefrom.

DEPONENT
`
  },
    {
    id: 'power-of-attorney',
    title: 'Special Power of Attorney (SPA)',
    description: 'A document to grant specific powers to another person (the agent or attorney-in-fact) to act on your behalf.',
    category: 'Legal',
    content: `
SPECIAL POWER OF ATTORNEY

KNOW ALL MEN BY THESE PRESENTS that I, [PRINCIPAL'S NAME], son/daughter/wife of [FATHER'S NAME], aged about __ years, residing at [ADDRESS], do hereby appoint, nominate and constitute [AGENT'S NAME], son/daughter/wife of [FATHER'S NAME], aged about __ years, residing at [AGENT'S ADDRESS], as my true and lawful attorney to do the following specific acts, deeds, and things for me, in my name and on my behalf:

1. To [Specify the power to be granted, e.g., 'to sell, transfer and convey my property located at...'].
2. To sign and execute any documents, sale deeds, or agreements necessary for the same.

... (full document content) ...

IN WITNESS WHEREOF, I have executed this Special Power of Attorney on this __ day of ________, 20__.

EXECUTANT (PRINCIPAL)

WITNESSES:
1.
2.
`
  }
];

export const officialLawLinks = [
  {
    title: 'Constitution of India',
    description: 'The supreme law of India.',
    href: 'https://legislative.gov.in/constitution-of-india/',
  },
  {
    title: 'Bharatiya Nyaya Sanhita (BNS)',
    description: 'The principal law on criminal procedure in India.',
    href: 'https://www.indiacode.nic.in/docData/2023/act-45-of-2023.pdf',
  },
   {
    title: 'Indian Penal Code (IPC)',
    description: 'The official criminal code of India (substantially replaced by BNS).',
    href: 'https://www.indiacode.nic.in/handle/123456789/2260?locale=en',
  },
  {
    title: 'Income Tax Act, 1961',
    description: 'The statute that governs income tax in India.',
    href: 'https://incometaxindia.gov.in/pages/acts/income-tax-act.aspx',
  },
];


// This function is to simulate adding a new question. In a real app, this would be an API call.
export const addCommunityQuestion = (question: any) => {
  let currentQuestions = getFromStorage(QUESTIONS_KEY, initialCommunityQuestions);
  const newQuestion = {
    id: `q${currentQuestions.length + 1}`,
    author: 'Anonymous User',
    ...question,
    timestamp: new Date().toISOString(),
    answers: [],
  };
  const updatedQuestions = [newQuestion, ...currentQuestions];
  setToStorage(QUESTIONS_KEY, updatedQuestions);
  communityQuestions = updatedQuestions;
  return newQuestion;
}

// This function is to simulate adding an answer. In a real app, this would be an API call.
export const addCommunityAnswer = (questionId: string, answer: any) => {
  let currentQuestions = getFromStorage(QUESTIONS_KEY, initialCommunityQuestions);
  const question = currentQuestions.find(q => q.id === questionId);
  if (question) {
    const newAnswer = {
      id: `a${question.answers.length + 1 + 100}`, // semi-random id
      ...answer,
      timestamp: new Date().toISOString(),
      pointsAwarded: null,
    };
    question.answers.push(newAnswer);
    setToStorage(QUESTIONS_KEY, currentQuestions);
    communityQuestions = currentQuestions;
    return newAnswer;
  }
  return null;
}
