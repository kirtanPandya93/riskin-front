export const courseData = [
    {
        "id": "frm1-mock-test",
        "type": "Mock Exam",
        "title": "FRM Part 1 Mock Test",
        "imageUrl": "FRM_L2_group.jpeg",
        "categories": ["FRM Part I", "Exams"],
        rating: 4.7,
        "crafted": { "name": "FRM Experts, Industry Veterans, IIT, IIM, Alumni" },
        "metadata": { "questions": 100 },
        price: [
            {
                current: 30,
                original: 50,
                currency: 'USD'
            },
            {
                current: 1500,
                original: 2000,
                currency: 'INR'
            },
        ],
        "href": "/login",
        "durationText": "100 Questions",
        "callouts": [
            "Real World Exam Simulation",
            "Timed Testing Experience",
            "100 Questions for FRM Part 1",
            "Ranked",
            "FRM Expert Crafted",
            "Club Members Avail Added Perks"
        ],
        type: ['Ranked', 'FRM 1'],
        isTimedTesting: true
    },
    {
        "id": "frm-guided-prep",
        "type": "Guided Prep",
        "title": "FRM GUIDED Prep",
        "imageUrl": "Product4.jpeg",
        "categories": ["FRM Part I & Part II", "Mentorship"],
        rating: 4.9,
        "instructor": {
            name: 'IIM, IIT Alumni, Goldman Sachs, HSBC ESG Consulting Experience',
            credentials: 'FRM, CFA, CQF Charter holders',
            "avatarUrl": "/mentors/rigved-placeholder.jpg"
        },
        price: [
            {
                current: 'Limited Time',
                original: 199,
                currency: 'USD'
            },
            {
                current: 10999,
                original: 12999,
                currency: 'INR'
            },
        ],
        "metadata": null,
        "href": "/courses-contact/frm-guided-classes",
        "durationText": "3 Month Daily Guided Prep",
        "callouts": [
            "Personalized Planner",
            "Dedicated Peer Study Group of 3",
            "Daily Mentor Guidance 💬 ",
            "Text and Voice Notes",
            "Timed Mocks",
            "Club Members Avail Added Perks",
            "3 Month Subscription",
            "6 Month Subscription",
        ],
        type: ['Bestseller', 'FRM 1', 'FRM 2', '3 Month Subscription', '6 Month Subscription'],
        isBestSeller: true,
        isLimitedSeats:true,
        getInfo: false,
    },
    {
        id: 'frm1-live',
        type: 'LIVE Course',
        title: 'FRM Part 1 LIVE Course',
        imageUrl: "Product3.jpeg",
        categories: ['FRM Part I', 'LIVE'],
        rating: 4.9,
        instructor: {
            name: 'Comprehensive FRM Part I Preparation with Structured Learning, Practice, Mentorship, Peer Engagement, and Placement Support',
            // credentials: 'FRM, CFA, CQF Charter holders',
            avatarUrl: '/mentors/sudhanshu-placeholder.jpg'
        },
        metadata: { students: 300 },
        price: [
            {
                current: 480,
                original: 480,
                currency: 'USD'
            },
            {
                current: 45000,
                original: 45000,
                currency: 'INR'
            },
        ],
        "href": "/courses-contact/frm-classes",
        durationText: "6 Month Course",
        callouts: [
            "210+ Hours",
            "Timed Mocks",
            "LIVE Video Lessons",
            "Weekend Classes",
            "Club Members Avail Added Perks",
            "Doubt Resolution"
        ],
        type: ['Premium', 'Bestseller'],
        isBestSeller: true,
        isLimitedTime: false,
        getInfo: false,
        isNextBatch: false,
        batchStart: 'April 18th'
    },
    {
        "id": "break-in-ib",
        "type": "Upcoming Course",
        "title": "Investment Banking Intensive (IBI) Certification Program",
        "imageUrl": "FRM_L2_1.jpeg",
        "categories": ["Investment Banking", "Career Prep"],
        rating: 4.8,
        instructor: {
            name: 'VP Investment Bankers',
            credentials: 'Goldman Sachs, HSBC, Citi Bank, IIM, IIT Alumni',
            avatarUrl: '/mentors/sudhanshu-placeholder.jpg'
        },
        "metadata": { "status": "Early Access" },
        "price": { "current": "Early Access" },
        "href": "/courses-contact/investment-banking-intensive-certification-summer-bootcamp",
        "durationText": null,
        price: [
            {
                current: 630,
                original: 699,
                currency: 'USD'
            },
            {
                current: 40500,
                original: 45000,
                currency: 'INR'
            },
        ],
        durationText: "45 Days Intensive Program",
        "callouts": [
            "120+ hours",
            "Live Video Lessons",
            "Self Paced Study Material",
            "Interview Preparation",
            "Club Members Avail Added Perks",
            "Industry Connections"
        ],
        type: ['Premium'],
        isPremium: true,
        isNextBatch: false,
        batchStart: 'February 10th'
    },
    {
        "id": "frm2-guided-prep",
        "type": "Guided Prep",
        "title": "FRM PART 2 GUIDED Prep",
        "imageUrl": "FRM2_Guided_Prep.jpeg",
        "categories": ["FRM Part II", "Mentorship"],
        rating: 4.9,
        "instructor": {
            "name": "Rigved Pimpalkar",
            "credentials": "FRM",
            "avatarUrl": "/mentors/rigved-placeholder.jpg"
        },
        price: [
            {
                current: 'Limited Time',
                original: 199,
                currency: 'USD'
            },
            {
                current: 10999,
                original: 12999,
                currency: 'INR'
            },
        ],
        "metadata": null,
        "href": "https://form.jotform.com/duttripul7/Certification-Mentorship-student",
        "durationText": "3 Month Daily Guided Prep",
        "callouts": [
            "Personalized Planner",
            "Dedicated Peer Study Group of 3",
            "Daily Mentor Guidance 💬 ",
            "Text and Voice Notes",
            "Timed Mocks"
        ],
        type: ['Bestseller', 'FRM 1', '3 Month Subscription'],
        isLimitedSeats:true,
    },
    {
        id: 'frm2-live',
        type: 'LIVE Course',
        title: 'FRM Part 2 LIVE Course',
        imageUrl: "Product2.jpeg",
        categories: ['FRM Part II', 'LIVE'],
        rating: 4.8,
        instructor: {
            name: 'Ex- Goldman Sachs',
            credentials: 'FRM, CFA, CQF Certified',
            avatarUrl: '/mentors/sudhanshu-placeholder.jpg'
        },
        metadata: { students: 300 },
        price: [
            {
                current: 425,
                original: 499,
                currency: 'USD'
            },
            {
                current: 'Early Access',
                original: 35000,
                currency: 'INR'
            }
        ],
        "href": "https://form.jotform.com/242775778345472",
        durationText: "6 Month Course",
        callouts: [
            "220+ Hours",
            "Timed Mocks",
            "LIVE Video Lessons",
            "Weekend Classes",
            "Club Members Avail Added Perks",
            "Doubt Resolution"
        ],
        type: ['Premium', 'Bestseller'],
        isLimitedTime: true,
        getInfo: false,
    },
    {
        "id": "rai1-mock",
        "type": "Mock Exam",
        "title": "RAI 1 Mock Test",
        "imageUrl": "FRM_L1_1.jpeg",
        "categories": ["RAI", "Exams", "Mock Test"],
        "rating": 4.9,
        "instructor": { "name": "RAI Expert Crafted" },
        "metadata": { "questions": 100 },
        price: [
            {
                current: 'Limited Time',
                original: 89,
                currency: 'USD'
            },
            { 
                current: 'Coming Soon', 
                original: 3499, 
                currency: 'INR' }
        ],
        "href": "/courses-contact/garp-rai-exam-prep-2025",
        "durationText": "100 Questions",
        "callouts": [
            "Ranking",
            "Real World Exam Simulation",
            "Timed Experience",
            "Club Members Avail Added Perks",
            "Doubt Resolution"
        ],
        type: ['Premium'],
    },
    {
        "id": "frm2-mock-test",
        "type": "Mock Exam", 
        "title": "FRM Part 2 Mock Test",
        "imageUrl": "FRM_L2_Mock.jpeg",
        "categories": ["FRM Part II", "Exams"],
        rating: 4.7,
        "instructor": { "name": "FRM Expert Crafted" }, 
        "metadata": { "questions": 80 }, 
        "price": [
            {
                current: 'Limited Time',
                original: 45,
                currency: 'USD'
            },
            { 
                "current": 'Coming Soon', 
                "currency": "INR" }
        ],
        "href": "#",
        "durationText": "80 Questions", 
        "callouts": [
            "Ranking",
            "Real World Exam Simulation",
            "Timed Experience",
            "Club Members Avail Added Perks",
            "Doubt Resolution"
        ],
        type: ['Ranked', 'FRM 2'],
        isEarlyAccess: true
    },
];