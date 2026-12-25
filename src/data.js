// EDIT YOUR CONTENT HERE. Empty values ('') stay hidden on the site.
export const profile = {
  email: '',      // 'you@example.com'
  whatsapp: '251932298929',   // digits with country code: '2519XXXXXXXX'
  photo: '/photo.webp',
  cv: '',         // put cv.pdf in /public, then '/cv.pdf'
  linkedin: 'https://www.linkedin.com/in/getayawkal-befkadu-5369742a2/',
  phone: '+251932298929',
  telegram: 'https://t.me/Getayawkal27',
  github: 'https://github.com/GetayawkalBefkadu'
}
export const services = [
  ['Clapperboard','Creative video editing','Creative short-form videos for brands and audiences.',['Adobe Premiere Pro and CapCut','Social media videos','Business promotional videos'],'Creative Videos'],
  ['Youtube','Video editing for YouTube','Long-form edits that hold attention.',['Storytelling and pacing','Visual transitions','Content optimization'],'Video Editing for YouTube'],
  ['PenTool','Content creation','Ideas and content for online audiences.',['Social media content','Video concepts and storytelling','Promotional content'],'Business & Social Media Management Content'],
  ['Code','Web development','Modern websites that work on every screen.',['Responsive websites','Business websites','Modern web interfaces'],'Web Development'],
  ['Database','Production ERP administration','Current experience at Waryt Wood Works.',['Production ERP support','Business system administration','User support and troubleshooting'],'ERP & IT Solutions'],
  ['Wrench','IT support','Current experience at Waryt Wood Works.',['Computer and network troubleshooting','Software support','Employee technical assistance'],'ERP & IT Solutions']
]
export const filters = ['Video Editing for YouTube','Creative Videos','Business & Social Media Management Content','Web Development','ERP & IT Solutions','All Projects']
const vimeo = (id, h, img, title, tall) => ({ title, tall,
  src:`https://player.vimeo.com/video/${id}?h=${h}&autoplay=1&dnt=1`, link:`https://vimeo.com/${id}`,
  image:`https://i.vimeocdn.com/video/${img}-d_640?region=us`,
  category: tall ? 'Creative Videos' : 'Video Editing for YouTube', text: tall ? 'Creative vertical video edit.' : 'Widescreen video edit for YouTube.' })
const social = (title, extra) => ({ title, tall:true, ...extra })
export const projects = [
  vimeo('1257942850','7fe2579e8d','2241784317-1b9096f4b85bfd3c771d2c929388028a167d30621b2fe188582da9efc55bd516','Creative video 1',true),
  vimeo('1257942848','8c485a1630','2241784330-626f8a68f650ae5de5c439080ce5b93007477fe3f29970e0607d63ccc4858835','Creative video 2',true),
  vimeo('1257936466','2916e5415b','2241776358-20193489f7cb0de63dd26bc5fb955be39fd337398c2d77d64941d3b1e73febd5','Monica: YouTube edit'),
  vimeo('1257936467','42d0dd2836','2241774935-88de0f53d7dfcaf0b0e8c09aac5ab2cdbb76e9ad949841c921399a2b294b3d21','Money short: YouTube edit'),
  vimeo('1257940521','5c6e9adc4f','2241780806-2966ee0811a39152a44d270d0baa544d1e284477a300387cd4bad996eac6a7ca','YouTube edit 3'),
  { title:'Waryt Wood Works website', category:'Web Development', text:'A business website showcasing the company, its products and services.', url:'https://www.warytwoodworks.com' },
  social('Abronal Health', { category:'Business & Social Media Management Content', video:'videos/abronal_health_60s.mp4', image:'videos/abronal_health_60s.jpg', text:'60-second business video.' }),
  social('Abronal TikTok', { category:'Business & Social Media Management Content', video:'videos/abronal_tiktok.mp4', image:'videos/abronal_tiktok.jpg', text:'60-second video for TikTok.' }),
  { title:'Abronal Technologies PLC', category:'ERP & IT Solutions', text:'ERP administration and support experience with a locally developed system used in business and production operations: process support, troubleshooting and operational technology. Abronal is an Ethiopian enterprise software company.', url:'https://abronal.com', cta:'Visit Abronal Technologies' },
]
export const jobs = [
  { org:'Waryt Wood Works', role:'IT & HR Officer / Production ERP System Administrator', period:'2 years as HR Officer, current workplace', points:['Provide IT support and troubleshooting','Manage and support business software systems','Support production ERP operations','Help employees with computer and system issues','Support the organization’s technology operations'] }
]
export const freelance = [] // { org, role, period, points:[] }
export const development = { title:'Marketing & Sales', org:'Muyalogy.com', status:'Currently Studying',
  text:'Developing my knowledge and practical understanding of marketing and sales, with an interest in digital marketing, customer engagement, sales strategies, business development, and promoting products and services through digital platforms.' }
