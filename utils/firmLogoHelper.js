import Img1 from "@/public/firmLogos/BarclaysLogo.png";
import Img2 from "@/public/firmLogos/CanaraBankLogo.png";
import Img3 from "@/public/firmLogos/CibilLogo.png";
import Img4 from "@/public/firmLogos/CitiBankLogo.png";
import Img17 from "@/public/firmLogos/DeloitteLogo.jpeg";
import Img5 from "@/public/firmLogos/EYLogo.png";
import Img6 from "@/public/firmLogos/HDFCLogo.png";
import Img7 from "@/public/firmLogos/HSBCLogo.png";
import Img8 from "@/public/firmLogos/IciciBankLogo.png";
import Img9 from "@/public/firmLogos/kpmgLogo.png";
import Img10 from "@/public/firmLogos/MoodysLogo.png";
import Img11 from "@/public/firmLogos/OliverWymanLogo.png";
import Img12 from "@/public/firmLogos/PNBLogo.png";
import Img13 from "@/public/firmLogos/pwcLogo.png";
import Img14 from "@/public/firmLogos/StandardCharteredLogo.png";
import Img15 from "@/public/firmLogos/State-StreetLogo.jpg";
import Img16 from "@/public/firmLogos/UnionBankLogo.png";

import PlaceholderFirmLogo from '@/public/team/team_placeholder.jpg';

const firmImages = {
    'BarclaysLogo.png': Img1,
    'CanaraBankLogo.png': Img2,
    'CibilLogo.png': Img3,
    'CitiBankLogo.png': Img4,
    'DeloitteLogo.jpeg': Img17,
    'EYLogo.png': Img5,
    'HDFCLogo.png': Img6,
    'HSBCLogo.png': Img7,
    'IciciBankLogo.png': Img8,
    'kpmgLogo.png': Img9,
    'MoodysLogo.png': Img10,
    'OliverWymanLogo.png': Img11,
    'PNBLogo.png': Img12,
    'pwcLogo.png': Img13,
    'StandardCharteredLogo.png': Img14,
    'State-StreetLogo.jpg': Img15,
    'UnionBankLogo.png': Img16,
};

export const getFirmLogoImage = (identifier) => {
    if (identifier && firmImages[identifier]) {
        return firmImages[identifier];
    }
    // Fallback logic: if identifier is a URL, return it directly
    if (typeof identifier === 'string' && (identifier.startsWith('http') || identifier.startsWith('/'))) {
        return identifier;
    }
    console.warn(`Firm logo image not found for identifier: "${identifier}". Using placeholder.`);
    return PlaceholderFirmLogo; // Return a default placeholder
};