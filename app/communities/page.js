"use client";

import React, { useRef, useEffect, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  PiWhatsappLogo, 
  PiLinkedinLogo, 
  PiUsers, 
  PiGlobe, 
  PiChartLineUp,
  PiHandshake,
  PiSparkle,
  PiArrowRight,
  PiCheckCircle,
  PiBrain,
  PiMedal,
  PiUsersFour,
  PiArrowUpRight
} from 'react-icons/pi';

gsap.registerPlugin(ScrollTrigger);

const CommunityPlatform = ({ platform, stats, features, link, color, bgPattern }) => {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  useGSAP(() => {
    const card = cardRef.current;
    
    gsap.set(card, {
      transformPerspective: 1000,
      transformStyle: "preserve-3d"
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: card,
        start: "top 85%",
        toggleActions: "play none none reverse"
      }
    });

    tl.from(card, {
      rotationY: 90,
      opacity: 0,
      duration: 1,
      ease: "power3.out"
    });
  }, { scope: cardRef });

  return (
    <div 
      ref={cardRef}
      className="relative h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={`relative h-full rounded-2xl overflow-hidden transition-all duration-500 ${
        isHovered ? 'transform -translate-y-2 shadow-2xl' : 'shadow-lg'
      }`}>
        {/* Dynamic Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className={`absolute inset-0 ${bgPattern}`}></div>
        </div>
        
        <div className="relative z-10 p-8 h-full flex flex-col bg-gradient-to-br from-white/95 to-white/90">
          {/* Platform Header */}
          <div className="flex items-center justify-between mb-6">
            <div className={`p-4 rounded-2xl ${color.bg} ${color.text} shadow-lg transform transition-transform duration-300 ${
              isHovered ? 'scale-110 rotate-3' : ''
            }`}>
              {platform.icon}
            </div>
            <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
              {platform.type}
            </span>
          </div>

          {/* Platform Title */}
          <h3 className="text-2xl font-bold text-gray-900 mb-2">{platform.name}</h3>
          <p className="text-gray-600 mb-6">{platform.description}</p>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            {stats.map((stat, idx) => (
              <div key={idx} className={`p-4 rounded-xl ${color.lightBg} transform transition-all duration-300 ${
                isHovered ? 'translate-x-1' : ''
              }`} style={{ transitionDelay: `${idx * 50}ms` }}>
                <div className={`text-3xl font-bold ${color.text} mb-1`}>{stat.value}</div>
                <div className="text-xs text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Features */}
          <div className="space-y-3 mb-8 flex-grow">
            {features.map((feature, idx) => (
              <div 
                key={idx} 
                className={`flex items-start gap-3 transform transition-all duration-300 ${
                  isHovered ? 'translate-x-2' : ''
                }`}
                style={{ transitionDelay: `${idx * 75}ms` }}
              >
                <PiCheckCircle className={`w-5 h-5 ${color.text} flex-shrink-0 mt-0.5`} />
                <span className="text-sm text-gray-700">{feature}</span>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <a 
            href={link} 
            target="_blank"
            rel="noopener noreferrer"
            className={`group flex items-center justify-center gap-2 w-full py-4 rounded-xl font-semibold transition-all duration-300 ${
              color.bg
            } text-white hover:shadow-lg transform hover:scale-105`}
          >
            Join Community
            <PiArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </div>
      </div>
    </div>
  );
};

const FloatingElement = ({ children, delay = 0, duration = 3, className = "" }) => {
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;
    
    gsap.to(element, {
      y: "random(-20, 20)",
      x: "random(-15, 15)",
      rotation: "random(-15, 15)",
      duration: duration,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: delay
    });
  }, [delay, duration]);

  return (
    <div ref={elementRef} className={`absolute ${className}`}>
      {children}
    </div>
  );
};

const NetworkVisualization = () => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Create nodes
    const nodes = [];
    const nodeCount = 50;
    
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 3 + 2,
        connections: []
      });
    }

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update nodes
      nodes.forEach(node => {
        node.x += node.vx;
        node.y += node.vy;
        
        if (node.x < 0 || node.x > canvas.width) node.vx = -node.vx;
        if (node.y < 0 || node.y > canvas.height) node.vy = -node.vy;
      });
      
      // Draw connections
      ctx.strokeStyle = 'rgba(0, 144, 109, 0.1)';
      ctx.lineWidth = 1;
      
      nodes.forEach((node, i) => {
        nodes.slice(i + 1).forEach(otherNode => {
          const distance = Math.hypot(node.x - otherNode.x, node.y - otherNode.y);
          if (distance < 100) {
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(otherNode.x, otherNode.y);
            ctx.stroke();
          }
        });
      });
      
      // Draw nodes
      ctx.fillStyle = '#00906D';
      nodes.forEach(node => {
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fill();
      });
      
      animationRef.current = requestAnimationFrame(animate);
    };
    
    animate();
    
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full" />;
};

const RiskInnCommunities = () => {
  const heroRef = useRef(null);
  const featuresRef = useRef(null);
  const ctaRef = useRef(null);

  const communityPlatforms = [
    {
      platform: {
        icon: <PiWhatsappLogo className="w-8 h-8 text-white" />,
        name: "WhatsApp Community",
        type: "INSTANT CONNECT",
        description: "Real-time discussions, daily insights, and instant support from peers worldwide."
      },
      stats: [
        { value: "25K+", label: "Active Members" },
        { value: "50+", label: "Countries" },
        { value: "24/7", label: "Live Support" },
        { value: "100+", label: "Daily Messages" }
      ],
      features: [
        "Daily market insights and risk analysis",
        "Instant doubt resolution and peer support",
        "Job alerts and career opportunities",
        "Study groups for FRM, SCR, RAI prep",
        "Exclusive webinar announcements"
      ],
      link: "https://chat.whatsapp.com/BoZX4XgHpKpD4CmH2l447e",
      color: {
        bg: "bg-green-500",
        text: "text-green-600",
        lightBg: "bg-green-50"
      },
      bgPattern: "bg-gradient-to-br from-green-100 to-emerald-100"
    },
    {
      platform: {
        icon: <PiLinkedinLogo className="w-8 h-8 text-white" />,
        name: "LinkedIn Network",
        type: "PROFESSIONAL GROWTH",
        description: "Connect with industry leaders, share achievements, and build your professional brand."
      },
      stats: [
        { value: "15K+", label: "Professionals" },
        { value: "100+", label: "Companies" },
        { value: "500+", label: "Weekly Posts" },
        { value: "80%", label: "Engagement Rate" }
      ],
      features: [
        "Industry insights from thought leaders",
        "Career advancement strategies",
        "Professional networking events",
        "Success stories and case studies",
        "Recruitment opportunities"
      ],
      link: "https://www.linkedin.com/company/riskinn",
      color: {
        bg: "bg-blue-600",
        text: "text-blue-600",
        lightBg: "bg-blue-50"
      },
      bgPattern: "bg-gradient-to-br from-blue-100 to-indigo-100"
    }
  ];

  const communityFeatures = [
    {
      icon: <PiGlobe className="w-6 h-6" />,
      title: "Global Network",
      description: "Connect with 40,000+ professionals across 100+ countries"
    },
    {
      icon: <PiChartLineUp className="w-6 h-6" />,
      title: "Career Growth",
      description: "Access exclusive job opportunities and mentorship"
    },
    {
      icon: <PiBrain className="w-6 h-6" />,
      title: "Knowledge Sharing",
      description: "Learn from industry experts and peer experiences"
    },
    {
      icon: <PiMedal className="w-6 h-6" />,
      title: "Merit-Based",
      description: "Join the top 1% in our excellence-driven community"
    }
  ];

  useGSAP(() => {
    // Hero animations
    const heroTl = gsap.timeline({
      defaults: { duration: 1, ease: "power3.out" }
    });

    heroTl
      .from(".hero-title", { y: 50, opacity: 0 })
      .from(".hero-subtitle", { y: 30, opacity: 0 }, "-=0.7")
      .from(".hero-stats > div", { 
        y: 40, 
        opacity: 0, 
        stagger: 0.1 
      }, "-=0.5");

    // Features animation
    gsap.from(".feature-card", {
      scrollTrigger: {
        trigger: featuresRef.current,
        start: "top 80%"
      },
      y: 60,
      opacity: 0,
      stagger: 0.15,
      duration: 0.8
    });

  }, { scope: heroRef });

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section ref={heroRef} className="relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-20">
          <NetworkVisualization />
        </div>

        {/* Floating Elements */}
        <FloatingElement className="top-20 left-10 text-[#00906D]/20" delay={0}>
          <PiUsers className="w-16 h-16" />
        </FloatingElement>
        <FloatingElement className="top-40 right-20 text-[#00906D]/20" delay={0.5}>
          <PiGlobe className="w-20 h-20" />
        </FloatingElement>
        <FloatingElement className="bottom-20 left-1/4 text-[#00906D]/20" delay={1}>
          <PiHandshake className="w-14 h-14" />
        </FloatingElement>

        <div className="relative z-10 container mx-auto px-4 py-20 lg:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-[#00906D]/10 text-[#00906D] px-4 py-2 rounded-full mb-6">
              <PiSparkle className="w-5 h-5" />
              <span className="text-sm font-semibold">Join the Top 1% Network</span>
            </div>
            
            <h1 className="hero-title text-5xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              Welcome to Our
              <span className="block text-[#00906D] mt-2">Global Communities</span>
            </h1>
            
            <p className="hero-subtitle text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
              Connect, collaborate, and accelerate your career with 40,000+ Finance and Risk professionals worldwide. Join our merit-based network today.
            </p>

            {/* Stats */}
            <div className="hero-stats grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
              {[
                { value: "40K+", label: "Members" },
                { value: "100+", label: "Countries" },
                { value: "95%", label: "Success Rate" },
                { value: "24/7", label: "Support" }
              ].map((stat, idx) => (
                <div key={idx} className="bg-white rounded-xl p-6 shadow-lg">
                  <div className="text-3xl font-bold text-[#00906D] mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Community Features */}
      <section ref={featuresRef} className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Join Our Communities?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Experience the power of collective growth and knowledge sharing
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {communityFeatures.map((feature, idx) => (
              <div key={idx} className="feature-card group">
                <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 h-full">
                  <div className="w-12 h-12 bg-[#00906D]/10 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <div className="text-[#00906D]">{feature.icon}</div>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Platform Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {communityPlatforms.map((platform, idx) => (
              <CommunityPlatform key={idx} {...platform} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section ref={ctaRef} className="py-20 px-4 bg-gradient-to-br from-[#00906D] to-teal-700">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Join the Elite Network?
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            Take the first step towards transforming your career in Finance and Risk Management
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="https://chat.whatsapp.com/BoZX4XgHpKpD4CmH2l447e"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white text-[#00906D] px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <PiWhatsappLogo className="w-6 h-6" />
              Join WhatsApp Community
              <PiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            
            <a 
              href="https://www.linkedin.com/company/riskinn"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white/10 backdrop-blur text-white border-2 border-white/30 px-8 py-4 rounded-xl font-semibold hover:bg-white/20 transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <PiLinkedinLogo className="w-6 h-6" />
              Connect on LinkedIn
              <PiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RiskInnCommunities;