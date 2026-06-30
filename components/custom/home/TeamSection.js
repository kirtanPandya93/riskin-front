"use client";
import React, { useCallback, useState } from "react";
import TeamMemberModal from "../base/modal/home/TeamMemberModal";
import PrafulImg from "../../../public/team/praful.jpeg";
import AmeyImg from "../../../public/team/aman_risk_inn.png";
import ShudhanshuImg from "../../../public/team/Sudhanshu_Kanwa.jpeg";
import ManshulImg from "../../../public/team/manshul_risk_inn.jpeg";
import RigvedImg from "../../../public/team/Rigved_Pimpalkar.jpeg";
import RipulImg from "../../../public/team/ripul_risk_inn.jpeg";
import GaneshImg from "../../../public/team/ganesh_nayak.jpeg";
import UmarImg from "../../../public/team/umar_risk_inn.jpg";
import AlexanderImg from "../../../public/team/alexander_kolker_risk_inn.jpeg";
import DiveshImg from "../../../public/team/Divesh_risk_inn.jpeg";
import SatyapriyaImg from "../../../public/team/Satyapriya_risk_inn.jpeg";
import KaranImg from "../../../public/team/karan_risk_inn.jpeg";
import TeamCardRail from "./subComponent/TeamCardRail";

const teamData = [
  {
    id: 1,
    name: "Ripul Dutt",
    title: "Founder & CEO",
    imageUrl: RipulImg,
    bio: `Ripul is the Founder of Risk Inn and a Graduate of IIT and Tulane University, USA. With a diverse background encompassing academic research (150+ citations), Product Management, Performance Marketing, and VC Management Consulting, Ripul brings a wealth of experience to the table. Ripul's global exposure, having worked in India, the USA, and Europe, adds depth to his understanding of market dynamics. Ripul believes in the power of teamwork and is passionate about empowering individuals to utilize their talents effectively, making him a key figure in fostering growth and innovation at Risk Inn.`, // Example multi-paragraph bio
    email: "ripul.dutt@riskinn.com",
    socials: {
      linkedin: "#",
      twitter: "#",
    },
  },
  {
    id: 4,
    name: "Praful Kumar Singh",
    title: "CTO",
    imageUrl: PrafulImg,
    bio: "He is the technical architect behind Risk Inn platform and leading the engineering team as well - who enjoys designing systems that are fast, scalable, and boring in the best possible way. He has worked with PHP, Python (Django & Flask), Ruby on Rails, and Go to build APIs and backend services, supported by MySQL, PostgreSQL, Redis, and Celery. He has hands-on experience deploying and running production systems on AWS and GCP using Docker, and cares deeply about clean code, system reliability, and long-term maintainability.",
    email: "praful@riskinn.com",
    socials: {
      linkedin: "#",
      twitter: "#",
    },
  },
  {
    id: 5,
    name: "Aman Sharma",
    title: "Technology Team",
    imageUrl: AmeyImg,
    bio: "Aman is in technology team with Risk Inn. With a deep background in areas like EdTech, Web2.0, Web3.0, AI/ML, He ensures our technology effectively empowers risk professionals worldwide. He is passionate about leveraging cutting-edge tools to create seamless user experiences and drive innovation in risk management education and talent connection.",
    email: "aman@riskinn.com",
    socials: {
      linkedin: "#",
      twitter: "#",
    },
  },
  {
    id: 6,
    name: "Karan Aggarwal",
    title: "Risk Modeling Mentor, Risk Management Upskilling Award Winner",
    imageUrl: KaranImg,
    bio: `Karan Aggarwal is one of India's leading trainers in Financial Modelling, Risk Modelling, Data Analytics, Actuarial Science. He has spearheaded several solution accelerators and prototypes in Risk and Analytics space. Karan has also authored a number of papers on Basel Modelling, IFRS 9 Modelling, Stress Testing & Machine Learning. He is widely regarded for his problem solving, thought leadership and intrapreneurship skills. His analytical mindset, solid fundamentals & the thirst to keep learning set him apart as a true authority in this field. Karan has also been awarded the Young Indian Entrepreneur Award by the Confederation Of Indian Industries in the year 2017.`, // Example multi-paragraph bio
    email: "#",
    socials: {
      linkedin: "#",
      twitter: "#",
    },
  },
  {
    id: 7,
    name: "Satyapriya Ojha",
    title: "Risk Modeling Mentor, FRM, CQF (Distinction), IIT Kharagpur",
    imageUrl: SatyapriyaImg,
    bio: `Satyapriya Ojha is a highly skilled Capital Markets and Risk professional with 12+ years of experience in Regulatory Capital, Valuation and Analytics. He is an IIT & IIM graduate and holds FRM charter (top quartile in all subjects of part I & part II) and a distinction from CQF institute. He is an expert in quantitative models used in valuation and risk management. He has worked as a consultant in several regulatory projects for some of the top banks in the US in BASEL III and FRTB space. Currently, he serves as a product owner for a top wealth management firm engaged in quantitative portfolio management for institutional clients.`, // Example multi-paragraph bio
    email: "#",
    socials: {
      linkedin: "#",
      twitter: "#",
    },
  },
  {
    id: 11,
    name: "Ganesh Nayak",
    title: "FRM Faculty",
    imageUrl: GaneshImg,
    bio: "Ganesh Sir brings over 10 years of experience in risk management at top investment banks and has mentored 10,000+ students across CFA® and FRM®. He is known for making complex finance concepts practical, clear, and exam-focused, with a teaching style built around strong fundamentals and real-world application. At Risk Inn, he helps learners prepare with the same structured, results-driven approach that has made him a trusted guide for finance professionals and serious exam aspirants.",
    email: "#",
    socials: {
      linkedin: "#",
      twitter: "#",
    }
  },
  {
    id: 2,
    name: "Sudhanshu Kanwar, CFA, FRM, CQF",
    title: "Mentor Extraordinaire",
    imageUrl: ShudhanshuImg,
    bio: `Mr. Sudhanshu Kanwar, FRM, CFA, CQF, is a seasoned leader with a distinguished career spanning global institutions like HSBC, Goldman Sachs, and the Government of India, he excels in strategy, quantitative Finance, and risk management. Certified by Harvard Business School, CFA Institute, GARP, CQF Institute, and Alteryx, he blends technical expertise with innovative problem-solving approaches informed by psychology and cognitive science. A member of the HBR Advisory Council, he brings cutting-edge insights and a proven track record of delivering transformative, data-driven solutions in his senior leadership role at a leading multinational organization.`, // Example multi-paragraph bio
    email: "shudhanshu@riskinn.com",
    socials: {
      linkedin: "#",
      twitter: "#",
    },
  },
  {
    id: 8,
    name: "Dr. Alexander Kolker",
    title: "Climate Finance Mentor, Full Bright",
    imageUrl: AlexanderImg,
    bio: `Dr. Alex Kolker is a climate science expert with a global perspective, focusing on the environmental and economic impacts of climate change. He has worked across the Gulf of Mexico, North Africa, and the Middle East, studying the intersection of environmental risk, infrastructure vulnerability, and climate resilience. His research informs evidence-based policy, climate adaptation planning, and resilience finance, particularly in regions facing sea level rise. A NATO Fellow and former Fulbright Scholar, Dr. Kolker’s work has been featured in major international media and award-winning documentaries. He brings a data-driven, interdisciplinary approach to advancing sustainable development and climate-aligned investment strategies.`, // Example multi-paragraph bio
    email: "ripul.dutt@riskinn.com",
    socials: {
      linkedin: "#",
      twitter: "#",
    },
  },
  {
    id: 9,
    name: "Rigved Pimpalkar, FRM",
    title: "FRM Mentor",
    imageUrl: RigvedImg,
    bio: `Rigved Pimpalkar is a seasoned Finance professional with over 5 years of experience in financial risk management, credit risk analysis, and technical analysis. A certified Financial Risk Manager and NSE-certified Technical Analyst, he has worked on developing credit risk frameworks, financial models, and ESG assessments, contributing to the retail sector and sustainability projects. Rigved has successfully conducted technical analysis training programs for over 170 participants and has a proven track record of mentoring aspiring Finance professionals. He combines practical expertise with a passion for simplifying complex financial concepts, making him an exceptional mentor for FRM Part 1 and Part 2 students.`, // Example multi-paragraph bio
    email: "rigved@riskinn.com",
    socials: {
      linkedin: "#",
      twitter: "#",
    },
  },
  {
    id: 3,
    name: "Umar Siddique",
    title: " Recruitment Head, Risk Inn",
    imageUrl: UmarImg,
    bio: `Umar Siddique is the Global Recruitment Head at Risk Inn, bringing a wealth of experience across diverse business verticals. Known for his strategic insight and dedication, he consistently elevates recruitment standards and drives impactful hiring solutions. With a strong focus on excellence, Umar is committed to aligning top talent with the organization’s vision and growth, ensuring Risk Inn remains at the forefront of industry leadership.`, // Example multi-paragraph bio
    email: "umar@riskinn.com",
    socials: {
      linkedin: "#",
      twitter: "#",
    },
  },
  // {
  //     id: 5, name: 'Manshul Arora', title: 'Mentor & Investment Banker, Europe', imageUrl: ManshulImg,
  //     bio: `Manshul is a Recruitment Expert at Risk Inn, specializing in guiding professionals as they navigate their careers in risk management. With a background as an investment banker and experience at esteemed firms like BlackRock and Morgan Stanley, he brings extensive knowledge to his mentorship. Manshul expertly helps candidates achieve industry certifications while providing strategic insights to facilitate their transition into high-impact roles. His commitment to fostering talent and understanding of market dynamics position him as a valuable resource for aspiring professionals.`, // Example multi-paragraph bio
  //     email: 'manshul@riskinn.com',
  //     socials: {
  //         linkedin: '#',
  //         twitter: '#',
  //     }
  // },
  {
    id: 10,
    name: "Divesh Jethwa",
    title: "Mentor",
    imageUrl: DiveshImg,
    bio: `Divesh Jethwa is an experienced investment strategist with deep expertise across equities, fixed income, and derivatives. He specializes in portfolio construction, tactical trading, and risk-adjusted strategies tailored to meet diverse financial objectives. With a disciplined, research-driven approach combining technical and fundamental analysis, he identifies growth opportunities, manages downside risk, and optimizes asset allocation. His focus on market intelligence and long-term value creation positions him as a trusted advisor in navigating complex financial markets.`, // Example multi-paragraph bio
    email: "divesh@riskinn.com",
    socials: {
      linkedin: "#",
      twitter: "#",
    },
  },
];

const TeamSection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);

  const openModal = useCallback((member) => {
    if (!member) return;
    setSelectedMember(member);
    setIsModalOpen(true);
    document.body.style.overflow = "hidden";
  }, []);

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedMember(null);
    // Optional: Re-enable body scroll
    document.body.style.overflow = "";
  };

  const handleCardClick = (event) => {
    // Find the closest ancestor element that matches the button selector
    const button = event.target.closest(".open-modal-button");

    // If a button was found in the click path
    if (button) {
      const memberId = button.getAttribute("data-member-id");
      if (memberId) {
        // Find the member in the original data array
        // Ensure IDs are compared correctly (e.g., string vs number)
        const member = teamData.find((m) => m.id.toString() === memberId);
        if (member) {
          openModal(member); // Call openModal with the found member data
        } else {
          console.warn("Member data not found for ID:", memberId);
        }
      }
    }
  };

  return (
    <section className="w-full py-16 px-4 sm:px-6 lg:px-8 bg-gray-100 overflow-hidden h-[100%]">
      {/* Section Header */}
      <div className="container mx-auto text-center mb-12">
        <span className="inline-block bg-[#00906D]/10 text-[#00906D] text-xs font-semibold px-3 py-1 rounded-full mb-2">
          Our Expert Crew
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
          Meet the Risk Inn Leadership
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Passionate professionals dedicated to empowering your journey in risk
          management.
        </p>
      </div>

      {/* Auto-Scrolling Cards */}

      {/* Add group class here for hover effects on cards */}
      <TeamCardRail teamData={teamData} onCardClick={openModal} />

      {/* Modal - Rendered conditionally */}
      {isModalOpen && selectedMember && (
        <TeamMemberModal member={selectedMember} onClose={closeModal} />
      )}
    </section>
  );
};

export default TeamSection;
