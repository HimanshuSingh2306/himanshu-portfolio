import type { ImageAsset } from "./models";

// Only owner-approved, redacted copies may be added to this allowlist.
function certificate(name: string, width: number, height: number, alt: string) {
  return {
    kind: "image" as const,
    image: { src: `/certificates/${name}.webp` as const, width, height, alt },
  };
}

export const approvedCertificates = {
  pbel: {
    kind: "pdf",
    file: "/certificates/ibm-generative-ai-internship.pdf",
    alt: "Himanshu Singh’s Generative AI internship completion certificate from IBMMooc, issued 16 September 2026.",
  },
  mnnit: certificate("mnnit-ai-ml-internship", 1280, 906,
    "Himanshu Singh’s AI and Machine Learning summer internship certificate from IIHMF, MNNIT Allahabad, 22 May to 22 June 2026."),
  "netcamp-1": certificate("netcamp-industrial-training", 1600, 1192,
    "Netcamp certificate for Himanshu Singh’s industrial training in networking, web and Android development."),
  "netcamp-2": certificate("netcamp-android-core-java", 1280, 951,
    "Netcamp certificate in Android with Core Java awarded to Himanshu Singh."),
  "netcamp-3": certificate("netcamp-summer-internship", 1600, 1189,
    "Netcamp summer internship certificate for Himanshu Singh, 9 September to 9 October 2026."),
  "netcamp-4": certificate("netcamp-network-management", 1280, 970,
    "Netcamp certificate for Himanshu Singh in Network Management and Web Development with Ethical Hacking."),
  uhack: certificate("uhack-4-certificate", 800, 543,
    "Certificate of Appreciation for Himanshu Singh’s participation in UHack 4.0 at United Group of Institutions."),
  yes: certificate("yes-plus-certificate", 1260, 873,
    "The Art of Living certificate for Himanshu Singh’s completion of YES!+, 16 to 19 April 2026."),
  venturex: certificate("venturex-certificate", 1164, 995,
    "Certificate of Participation for Himanshu Singh with Team Model Mavericks at VentureX, E-Summit 2026."),
} as const;

export const appreciation = {
  kind: "image",
  image: {
    src: "/achievements/academic-appreciation-letter.webp", width: 497, height: 618,
    alt: "Letter from United College of Engineering & Research dated 14 November 2025 recognizing Himanshu Singh’s first sessional test score of 95 out of 100.",
  },
} as const;

export const campus: ImageAsset = {
  src: "/achievements/iit-ism-dhanbad-campus.webp", width: 1152, height: 763,
  alt: "Himanshu Singh in front of the IIT (ISM) Dhanbad campus sign.",
};
