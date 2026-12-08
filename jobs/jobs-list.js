
const jobCat = [
    {
        index:0,
        image: "../images/google.png",
        name: "Google",
        pay: "60 LPA",
        type: "fulltime",
        typeLabel: "Full-time",
        jobRole: "Frontend Developer",
        workHours: "9:00 AM - 6:00 PM",
        vacancy: 12,
        workLocation: "Office - Bengaluru",
        jobDescription: "We are looking for a skilled and creative Frontend Developer to join our engineering team at Google. The selected candidate will be responsible for building modern, responsive, and user-friendly web applications that deliver seamless digital experiences. You will work closely with UI/UX designers, backend developers, and product managers to transform design concepts into high-quality, functional interfaces. Your responsibilities will include developing reusable UI components, optimizing website performance, ensuring cross-browser compatibility, and maintaining clean, scalable code. You will also participate in code reviews, troubleshoot technical issues, and continuously explore new frontend technologies to improve the overall user experience. The ideal candidate should have a strong understanding of modern JavaScript frameworks, responsive design principles, and web development best practices.",
        eligibility: {
            experience: "2+ years of experience in frontend development or building production-level web applications",
            education: "Bachelor's degree in Computer Science, Information Technology, Software Engineering, or a related field. Equivalent practical experience may also be considered."
        }
    },
    {
        index:1,
        image: "../images/apple.png",
        name: "Apple",
        pay: "55 LPA",
        type: "freelancer",
        typeLabel: "Freelancer",
        jobRole: "iOS Developer",
        workHours: "Flexible - 20 hours/week",
        vacancy: 6,
        workLocation: "WFH",
        jobDescription: "Apple is seeking a talented iOS Developer to contribute to the development and improvement of innovative mobile applications. In this freelance role, you will work on creating smooth, reliable, and visually appealing iOS experiences that meet high standards of performance and usability. Your responsibilities will include developing new application features, writing clean and maintainable Swift code, integrating APIs, fixing bugs, and improving application performance across supported Apple devices. You will collaborate with designers and other developers to ensure that applications follow Apple's design guidelines and provide a consistent user experience. The role also involves testing application functionality, identifying technical issues, and keeping up with the latest developments in the iOS ecosystem. We are looking for someone who is self-motivated, detail-oriented, and comfortable managing independent development tasks within agreed deadlines.",
        eligibility: {
            experience: "3+ years of experience in iOS application development, with practical knowledge of Swift and the Apple development ecosystem",
            education: "Bachelor's degree in Computer Science, Software Engineering, Information Technology, or equivalent professional development experience."
        }
    },
    {
        index:2,
        image: "../images/facebook.png",
        name: "Facebook",
        pay: "50 LPA",
        type: "fulltime",
        typeLabel: "Full-time",
        jobRole: "Backend Engineer",
        workHours: "10:00 AM - 7:00 PM",
        vacancy: 10,
        workLocation: "Office - Menlo Park",
        jobDescription: "We are hiring a Backend Engineer to help design, develop, and maintain scalable server-side systems that support products used by millions of people worldwide. You will be responsible for building reliable backend services, developing efficient APIs, managing databases, and ensuring smooth communication between different application components. Working alongside frontend engineers, product managers, and infrastructure teams, you will contribute to the architecture and implementation of new features while improving the performance and reliability of existing systems. Your daily work will involve writing maintainable code, identifying and resolving server-side issues, optimizing database queries, implementing secure data-handling practices, and participating in technical discussions and code reviews. The ideal candidate should enjoy solving complex engineering problems and have a strong understanding of backend architecture, distributed systems, and software development principles.",
        eligibility: {
            experience: "2+ years of professional experience in backend development, API design, or server-side software engineering",
            education: "Bachelor's degree in Computer Science, Software Engineering, Information Technology, or a related engineering field."
        }
    },
    {
        index:3,
        image: "../images/instagram.png",
        name: "Instagram",
        pay: "42 LPA",
        type: "parttime",
        typeLabel: "Part-time",
        jobRole: "Social Media Analyst",
        workHours: "1:00 PM - 5:00 PM",
        vacancy: 4,
        workLocation: "WFH",
        jobDescription: "Instagram is looking for a data-driven and creative Social Media Analyst to monitor content performance, analyze audience behavior, and identify opportunities to improve engagement across social media campaigns. In this role, you will collect and interpret social media data, track important performance indicators, prepare analytical reports, and provide actionable recommendations to improve content strategies. You will work with marketing and content teams to understand audience preferences, evaluate campaign effectiveness, monitor emerging trends, and identify the types of content that generate meaningful interactions. You will also help track competitor activities, prepare weekly and monthly performance summaries, and communicate insights in a clear and understandable manner. The ideal candidate should have a strong interest in digital marketing, social media trends, data analysis, and audience engagement.",
        eligibility: {
            experience: "1+ year of experience in social media management, digital marketing, marketing analytics, or a similar role",
            education: "Bachelor's degree in Marketing, Communications, Business Administration, Media Studies, or a related field. Knowledge of social media analytics tools is preferred."
        }
    },
    {
        index:4,
        image: "../images/joboralogo.png",
        name: "Jobora",
        pay: "49 LPA",
        type: "fulltime",
        typeLabel: "Full-time",
        jobRole: "Product Designer",
        workHours: "9:30 AM - 6:30 PM",
        vacancy: 3,
        workLocation: "Hybrid - New Delhi",
        jobDescription: "Jobora is seeking an imaginative and user-focused Product Designer to help create meaningful digital experiences that make job searching and recruitment easier. You will be responsible for understanding user needs, researching design challenges, developing wireframes, creating interactive prototypes, and transforming ideas into polished product interfaces. Working closely with developers, product managers, and other stakeholders, you will contribute to the complete design process, from initial brainstorming and user research to final implementation and design improvements. You will also conduct usability reviews, maintain consistent design systems, improve existing user journeys, and ensure that all interfaces are accessible, intuitive, and visually appealing across different devices. The ideal candidate should have a strong eye for detail, creative problem-solving abilities, and a genuine interest in building products that solve real-world problems for job seekers and employers.",
        eligibility: {
            experience: "2+ years of experience in product design, UI/UX design, or digital interface design, with a portfolio demonstrating completed projects",
            education: "Bachelor's degree in Product Design, Graphic Design, Human-Computer Interaction, Visual Communication, or a related field. Equivalent design experience may be considered."
        }
    },
    {
        index:5,
        image: "../images/uber.png",
        name: "Uber",
        pay: "38 LPA",
        type: "fulltime",
        typeLabel: "Full-time",
        jobRole: "Mobile App Developer",
        workHours: "10:00 AM - 7:00 PM",
        vacancy: 8,
        workLocation: "Office - San Francisco",
        jobDescription: "Uber is looking for a passionate Mobile App Developer to build, enhance, and maintain high-quality mobile application features that improve the experience of riders and drivers. You will work with a team of engineers and designers to develop responsive, reliable, and efficient mobile solutions that support everyday transportation needs. Your responsibilities will include implementing new application features, integrating backend APIs, improving application performance, fixing bugs, and ensuring compatibility across different mobile devices and operating system versions. You will also contribute to technical planning, participate in code reviews, write automated tests, and collaborate with cross-functional teams to deliver seamless application updates. The ideal candidate should have a solid understanding of mobile application development, user interface implementation, application architecture, and modern software development practices.",
        eligibility: {
            experience: "2+ years of professional experience in Android, iOS, Flutter, React Native, or cross-platform mobile application development",
            education: "Bachelor's degree in Computer Science, Information Technology, Software Engineering, or equivalent practical experience in mobile development."
        }
    },
    {
        index:6,
        image: "../images/wordpress.png",
        name: "WordPress",
        pay: "30 LPA",
        type: "parttime",
        typeLabel: "Part-time",
        jobRole: "WordPress Support Specialist",
        workHours: "Flexible - 25 hours/week",
        vacancy: 5,
        workLocation: "WFH",
        jobDescription: "WordPress is looking for a customer-focused WordPress Support Specialist to assist users with website-related technical issues and help them get the most out of the WordPress platform. You will be responsible for responding to customer queries, troubleshooting website errors, identifying plugin and theme conflicts, assisting with website configuration, and providing clear step-by-step technical guidance. You will also help users resolve common hosting, customization, performance, and website maintenance issues while ensuring that support requests are handled professionally and efficiently. The role involves documenting recurring problems, preparing helpful support resources, collaborating with technical teams when complex issues arise, and staying updated with WordPress features and ecosystem changes. The ideal candidate should have good communication skills, basic web development knowledge, and the ability to explain technical solutions in a simple and understandable manner.",
        eligibility: {
            experience: "1+ year of experience in WordPress website management, technical support, website development, or customer assistance",
            education: "Diploma or bachelor's degree in Computer Science, Information Technology, Web Development, or a related field. Practical WordPress experience and knowledge of HTML, CSS, and basic PHP are preferred."
        }
    },
    {
        index:7,
        image: "../images/yahoo.png",
        name: "Yahoo",
        pay: "35 LPA",
        type: "fulltime",
        typeLabel: "Full-time",
        jobRole: "Data Analyst",
        workHours: "9:00 AM - 6:00 PM",
        vacancy: 7,
        workLocation: "Hybrid - New York",
        jobDescription: "Yahoo is seeking a detail-oriented Data Analyst to transform complex business data into meaningful insights that support strategic planning and product development. In this role, you will collect, clean, organize, and analyze datasets from multiple sources to identify patterns, trends, and opportunities for improvement. You will create dashboards, prepare reports, monitor key performance indicators, and present analytical findings to business and product teams in a clear and actionable format. You will also collaborate with different departments to understand business requirements, develop useful reporting solutions, validate data accuracy, and support data-driven decision-making. Your responsibilities may include performing statistical analysis, writing SQL queries, maintaining reporting systems, and identifying changes in user behavior and business performance. The ideal candidate should have strong analytical thinking, attention to detail, and the ability to communicate technical findings to non-technical stakeholders.",
        eligibility: {
            experience: "2+ years of experience in data analysis, business intelligence, reporting, or a related analytical role",
            education: "Bachelor's degree in Statistics, Data Science, Mathematics, Economics, Computer Science, or a related quantitative field. Knowledge of SQL, Excel, and data visualization tools is preferred."
        }
    }
];
