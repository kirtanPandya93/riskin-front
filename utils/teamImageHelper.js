import AlexanderKolkerImage from '@/public/team/alexander_kolker_risk_inn.jpeg';
import AvadhootRiskInnImage from '@/public/team/avadoot_risk_inn.jpeg';
import RigvedPimpalkarImage from '@/public/team/Rigved_Pimpalkar.jpeg';
import SudhanshuKanwaImage from '@/public/team/Sudhanshu_Kanwa.jpeg';
import AmanRiskInnImage from '@/public/team/aman_risk_inn.png';
import KaranRiskInnImage from '@/public/team/karan_risk_inn.jpeg';
import RipulRiskInnImage from '@/public/team/ripul_risk_inn.jpeg';
import GaneshNayakImage from '@/public/team/ganesh_nayak.jpeg';
import UmarRiskInnImage from '@/public/team/umar_risk_inn.jpg';
import AmeyRiskInnImage from '@/public/team/amey_risk_inn.jpeg';
import ManshulRiskInnImage from '@/public/team/manshul_risk_inn.jpeg';
import SatyapriyaRiskInnImage from '@/public/team/Satyapriya_risk_inn.jpeg';
import VineetBajajImage from '@/public/team/vineet-bajaj.png';
import DiveshRiskInnImage from '@/public/team/Divesh_risk_inn.jpeg';
import PlaceholderMentorImage from '@/public/team/team_placeholder.jpg';

import Testimonial1 from '@/public/testimonials/testimonial1.png';
import Testimonial2 from '@/public/testimonials/testimonial2.png';
import Testimonial3 from '@/public/testimonials/testimonial3.png';
import Testimonial4 from '@/public/testimonials/testimonial4.png';


import TeamPlaceHolder from '@/public/team/team_placeholder.jpg';

const teamImages = {
    'alexander_kolker_risk_inn.jpeg': AlexanderKolkerImage,
    'avadoot_risk_inn.jpeg': AvadhootRiskInnImage,
    'Rigved_Pimpalkar.jpeg': RigvedPimpalkarImage,
    'Sudhanshu_Kanwa.jpeg': SudhanshuKanwaImage,
    'aman_risk_inn.png': AmanRiskInnImage,
    'karan_risk_inn.jpeg': KaranRiskInnImage,
    'ripul_risk_inn.jpeg': RipulRiskInnImage,
    'umar_risk_inn.jpg': UmarRiskInnImage,
    'amey_risk_inn.jpeg': AmeyRiskInnImage,
    'manshul_risk_inn.jpeg': ManshulRiskInnImage,
    'Satyapriya_risk_inn.jpeg': SatyapriyaRiskInnImage,
    'vineet-bajaj.png': VineetBajajImage,
    'Divesh_risk_inn.jpeg': DiveshRiskInnImage,
    'ganesh_nayak.jpeg': GaneshNayakImage,

    'testimonial1.png': Testimonial1,
    'testimonial2.png': Testimonial2,
    'testimonial3.png': Testimonial3,
    'testimonial4.png': Testimonial4,

    'team_placeholder.jpg': TeamPlaceHolder,

    'Alexander Kolker': AlexanderKolkerImage,
    'Avadhoot Muli': AvadhootRiskInnImage, 
    'Rigved Pimpalkar': RigvedPimpalkarImage,
    'Sudhanshu Kanwar': SudhanshuKanwaImage,
    'Aman Sharma': AmanRiskInnImage,
    'Karan': KaranRiskInnImage,
    'Ripul Dutt': RipulRiskInnImage,
    'Ganesh Nayak': GaneshNayakImage,
    'Umar Siddique': UmarRiskInnImage,
    'Amey': AmeyRiskInnImage, 
    'Manshul Arora': ManshulRiskInnImage,
    'Satyapriya': SatyapriyaRiskInnImage, 
    'Vineet Bajaj': VineetBajajImage,
    'Divesh Jethwa': DiveshRiskInnImage,
};

export const getTeamMemberImage = (identifier) => {
    if (identifier && teamImages[identifier]) {
        return teamImages[identifier];
    }
    // Fallback logic: if identifier is a URL, return it directly
    if (typeof identifier === 'string' && (identifier.startsWith('http') || identifier.startsWith('/'))) {
        return identifier;
    }
    console.warn(`Team image not found for identifier: "${identifier}". Using placeholder.`);
    return PlaceholderMentorImage; // Return a default placeholder
};
