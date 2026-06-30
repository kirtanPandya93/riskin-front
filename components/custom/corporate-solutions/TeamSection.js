"use client";
import React, { useCallback, useState } from 'react';
import TeamMemberModal from '../base/modal/home/TeamMemberModal';
import AmeyImg from "../../../public/team/aman_risk_inn.png"
import ManshulImg from "../../../public/team/manshul_risk_inn.jpeg"
import RigvedImg from "../../../public/team/Rigved_Pimpalkar.jpeg"
import RipulImg from "../../../public/team/ripul_risk_inn.jpeg"
import UmarImg from "../../../public/team/umar_risk_inn.jpg"
import AlexanderImg from "../../../public/team/alexander_kolker_risk_inn.jpeg"
import DiveshImg from "../../../public/team/Divesh_risk_inn.jpeg"
import TeamCardRail from '../home/subComponent/TeamCardRail';

// Corporate page team data - excluding Sudhanshu Kanwar
const teamData = [
    {
        id: 1, name: 'Ripul Dutt', title: 'Founder & CEO', imageUrl: RipulImg,
        bio: `Ripul is the Founder of Risk Inn and a Graduate of IIT and Tulane University, USA. With a diverse background encompassing academic research (150+ citations), Product Management, Performance Marketing, and VC Management Consulting, Ripul brings a wealth of experience to the table. Ripul's global exposure, having worked in India, the USA, and Europe, adds depth to his understanding of market dynamics. Ripul believes in the power of teamwork and is passionate about empowering individuals to utilize their talents effectively, making him a key figure in fostering growth and innovation at Risk Inn.`,
        email: 'ripul.dutt@riskinn.com',
        socials: {
            linkedin: '#',
            twitter: '#',
        }
    },
    {
        id: 4, name: 'Aman Sharma', title: 'CTO', imageUrl: AmeyImg,
        bio: "Aman is the technical architect behind the Riskinn platform, leading our engineering team to build robust, scalable, and secure learning and career development solutions. With a deep background in areas like EdTech, Web2.0, Web3.0, AI/ML, He ensures our technology effectively empowers risk professionals worldwide. He is passionate about leveraging cutting-edge tools to create seamless user experiences and drive innovation in risk management education and talent connection.",
        email: 'aman@riskinn.com',
        socials: {
            linkedin: '#',
            twitter: '#',
        }
    },
    {
        id: 6, name: 'Dr. Alexander Kolker', title: 'Climate Finance Mentor, Full Bright', imageUrl: AlexanderImg,
        bio: `Dr. Alex Kolker is a climate science expert with a global perspective, focusing on the environmental and economic impacts of climate change. He has worked across the Gulf of Mexico, North Africa, and the Middle East, studying the intersection of environmental risk, infrastructure vulnerability, and climate resilience. His research informs evidence-based policy, climate adaptation planning, and resilience finance, particularly in regions facing sea level rise. A NATO Fellow and former Fulbright Scholar, Dr. Kolker's work has been featured in major international media and award-winning documentaries. He brings a data-driven, interdisciplinary approach to advancing sustainable development and climate-aligned investment strategies.`,
        email: 'ripul.dutt@riskinn.com',
        socials: {
            linkedin: '#',
            twitter: '#',
        }
    },
    {
        id: 7, name: 'Rigved Pimpalkar, FRM', title: 'FRM Mentor', imageUrl: RigvedImg,
        bio: `Rigved Pimpalkar is a seasoned Finance professional with over 5 years of experience in financial risk management, credit risk analysis, and technical analysis. A certified Financial Risk Manager and NSE-certified Technical Analyst, he has worked on developing credit risk frameworks, financial models, and ESG assessments, contributing to the retail sector and sustainability projects. Rigved has successfully conducted technical analysis training programs for over 170 participants and has a proven track record of mentoring aspiring Finance professionals. He combines practical expertise with a passion for simplifying complex financial concepts, making him an exceptional mentor for FRM Part 1 and Part 2 students.`,
        email: 'rigved@riskinn.com',
        socials: {
            linkedin: '#',
            twitter: '#',
        }
    },
    {
        id: 3, name: 'Umar Siddique', title: ' Recruitment Head, Risk Inn', imageUrl: UmarImg,
        bio: `Umar Siddique is the Global Recruitment Head at Risk Inn, bringing a wealth of experience across diverse business verticals. Known for his strategic insight and dedication, he consistently elevates recruitment standards and drives impactful hiring solutions. With a strong focus on excellence, Umar is committed to aligning top talent with the organization's vision and growth, ensuring Risk Inn remains at the forefront of industry leadership.`,
        email: 'umar@riskinn.com',
        socials: {
            linkedin: '#',
            twitter: '#',
        }
    },
    {
        id: 8, name: 'Divesh Jethwa', title: 'Mentor', imageUrl: DiveshImg,
        bio: `Divesh Jethwa is an experienced investment strategist with deep expertise across equities, fixed income, and derivatives. He specializes in portfolio construction, tactical trading, and risk-adjusted strategies tailored to meet diverse financial objectives. With a disciplined, research-driven approach combining technical and fundamental analysis, he identifies growth opportunities, manages downside risk, and optimizes asset allocation. His focus on market intelligence and long-term value creation positions him as a trusted advisor in navigating complex financial markets.`,
        email: 'divesh@riskinn.com',
        socials: {
            linkedin: '#',
            twitter: '#',
        }
    },
];


const TeamSection = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedMember, setSelectedMember] = useState(null);

    const openModal = useCallback((member) => {
        if (!member) return;
        setSelectedMember(member);
        setIsModalOpen(true);
        document.body.style.overflow = 'hidden';
      }, []);


    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedMember(null);
        document.body.style.overflow = '';
    };

  const handleCardClick = (event) => {
    const button = event.target.closest('.open-modal-button');

    if (button) {
      const memberId = button.getAttribute('data-member-id');
      if (memberId) {
        const member = teamData.find(m => m.id.toString() === memberId);
        if (member) {
          openModal(member);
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
                    Passionate professionals dedicated to empowering your journey in risk management.
                </p>
            </div>

            {/* Auto-Scrolling Cards */}
            <TeamCardRail teamData={teamData} onCardClick={openModal} />

            {/* Modal - Rendered conditionally */}
            {isModalOpen && selectedMember && (
                <TeamMemberModal member={selectedMember} onClose={closeModal} />
            )}

        </section>
    );
};

export default TeamSection;
