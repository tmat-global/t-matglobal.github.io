export interface Project {
  slug: string;
  name: string;
  arabicName: string;
  sector: string;
  arabicSector: string;
  caption: string;
  arabicCaption: string;
  image: string;
  serviceSlugs: string[];
}

export const projects: Project[] = [
  {
    slug: "hotel-ops",
    name: "DevSecOps for Hotel Operations SaaS",
    arabicName: "DevSecOps لمنصة عمليات فندقية (SaaS)",
    sector: "Hospitality SaaS",
    arabicSector: "تقنية الضيافة (SaaS)",
    caption:
      "CI/CD pipelines, cloud infrastructure, and 24/7 security operations for a multi-property hospitality platform",
    arabicCaption:
      "خطوط أنابيب CI/CD وبنية سحابية وعمليات أمان مُدارة على مدار الساعة لمنصة عمليات فندقية متعددة الفروع",
    image: "/projects/project-hotel-ops.png",
    serviceSlugs: [
      "cicd-pipeline-security",
      "cloud-security",
      "managed-devsecops",
    ],
  },
  {
    slug: "healthcare",
    name: "Hospital Information System",
    arabicName: "نظام معلومات المستشفيات",
    sector: "Healthcare",
    arabicSector: "الرعاية الصحية",
    caption:
      "Full-cycle development and secure delivery of a hospital management platform, built as the client's software development partner",
    arabicCaption:
      "تطوير وتسليم آمن متكامل لمنصة إدارة مستشفيات بصفتنا الشريك التقني لتطوير البرمجيات للعميل",
    image: "/projects/project-healthcare.png",
    serviceSlugs: ["software-development", "product-application-security"],
  },
  {
    slug: "erp",
    name: "Enterprise ERP Suite",
    arabicName: "منظومة تخطيط موارد المؤسسات (ERP)",
    sector: "Manufacturing & Enterprise",
    arabicSector: "التصنيع والمؤسسات",
    caption:
      "End-to-end development, deployment, and managed operations of a manufacturing ERP delivered for an international client",
    arabicCaption:
      "تطوير ونشر وتشغيل مُدار شامل لنظام تخطيط موارد المؤسسات (ERP) الصناعي لعميل دولي",
    image: "/projects/project-erp.png",
    serviceSlugs: ["software-development", "managed-devsecops"],
  },
  {
    slug: "lims",
    name: "Laboratory Information System",
    arabicName: "نظام إدارة معلومات المختبرات الطبية",
    sector: "Healthcare Software",
    arabicSector: "البرمجيات الصحية",
    caption:
      "Designed, built, and securely delivered a medical lab platform for a healthcare software client",
    arabicCaption:
      "تصميم وبناء وتسليم آمن لمنصة إدارة معلومات المختبرات الطبية لعميل في قطاع البرمجيات الصحية",
    image: "/projects/project-lims.png",
    serviceSlugs: ["software-development", "devsecops-consulting"],
  },
];
