"use client";

import { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ExternalLink, Code2, Terminal, ChevronRight, MessageCircle, X, ChevronLeft, GraduationCap, Download, Briefcase, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- TIPOS ---
interface Project {
  title: string;
  description: string;
  tags: string[];
  link: string;
  type: string;
  images: string[]; 
}

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [activeSection, setActiveSection] = useState('inicio');

  // --- CONFIGURACIÓN ---
  const whatsappNumber = "5491126583267"; 
  const whatsappMessage = "Hola Emanuel, vi tu portafolio y me gustaría contactarte.";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
  
  // Efecto Typewriter (Agregué RPA aquí también)
  const roles = ["Desarrollador Full Stack", "Técnico Universitario (UTN)", "Especialista en Automatización (RPA)"];
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Función para detectar video
  const isVideo = (url: string) => url?.toLowerCase().endsWith('.mp4');

  // --- PROYECTOS (AHORA CON RPA INCLUIDO) ---
  const projects: Project[] = [
    {
      title: "Bot RPA - Carga Automática de Pólizas",
      description: "Automatización de procesos para la carga masiva de pólizas de seguros. El bot lee archivos Excel/CSV, inicia sesión en el portal de la aseguradora y carga los datos automáticamente, validando errores y generando reportes de estado.",
      tags: ["Python", "Selenium", "Pandas", "Automation"],
      link: "https://github.com/Emapastrana21/RPA-Carga-Polizas",
      type: "Freelance / Automatización",
      images: [
        "/proyectos/rpa.mp4"
      ]
    },
    {
        title: "Billetera Virtual / Homebanking",
        description: "Simulación completa de un sistema bancario digital. Permite realizar transferencias, pago de servicios, conversión de moneda y visualización de historial de movimientos con seguridad integrada.",
        tags: ["React", "Java / Spring", "MySQL", "Security"],
        link: "https://github.com/Emapastrana21", 
        type: "Proyecto Final / Completo",
        images: [
          "/proyectos/homebanking.mp4" 
        ]
    },
    {
      title: "Sistema Llamador de Hospitales",
      description: "Sistema integral para gestión de turnos en clínicas. Manejo de colas y visualización en tiempo real en monitores de sala mediante WebSockets.",
      tags: ["Node.js", "Socket.IO", "SQL", "Full Stack"],
      link: "https://github.com/Emapastrana21/llamador-cm",
      type: "Tesis / Académico",
      images: [
        "/proyectos/llamador-1.png",
        "/proyectos/llamador-2.png",
        "/proyectos/llamador-3.png"
      ]
    },
    {
      title: "App Radio FM Streaming",
      description: "Aplicación para estación de radio con reproductor de audio persistente, bajo consumo de datos y diseño responsive para móviles.",
      tags: ["JavaScript", "Audio API", "Mobile Design"],
      link: "https://github.com/Emapastrana21/Radio-Rhema-App-Android",
      type: "Freelance / Real",
      images: [
        "/proyectos/radio-1.jpeg",
        "/proyectos/radio-2.jpeg",
        "/proyectos/radio-3.jpeg"
      ]
    },
    {
      title: "Agregador de Ofertas",
      description: "Plataforma web que centraliza promociones y descuentos. Filtrado dinámico de productos y manejo de grandes volúmenes de datos.",
      tags: ["Next.js", "Tailwind", "Data Handling"],
      link: "https://github.com/Emapastrana21/promo-app",
      type: "Proyecto Personal",
      images: [
        "/proyectos/app promo 1.png",
        "/proyectos/app promo 2.png",
        "/proyectos/app promo 3.png"
      ]
    }
  ];

  // --- HANDLERS ---
  const openModal = (project: Project) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
  };

  const nextImage = (e: any) => { 
    e.stopPropagation();
    if (!selectedProject) return;
    setCurrentImageIndex((prev) => (prev + 1) % selectedProject.images.length);
  };

  const prevImage = (e: any) => { 
    e.stopPropagation();
    if (!selectedProject) return;
    setCurrentImageIndex((prev) => (prev - 1 + selectedProject.images.length) % selectedProject.images.length);
  };

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        setActiveSection(id);
    }
  };

  // Variantes de animación
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <main className="min-h-screen bg-[#0f172a] text-slate-300 font-sans selection:bg-cyan-500/30 overflow-hidden relative">
      
      {/* --- NAVBAR FLOTANTE --- */}
      <div className="fixed top-0 left-0 right-0 z-40 flex justify-center pt-4 pointer-events-none">
        <nav className="pointer-events-auto bg-slate-900/50 backdrop-blur-xl border border-white/10 px-6 py-3 rounded-full shadow-2xl flex gap-6 items-center">
            {['Inicio', 'Proyectos', 'Educación', 'Stack'].map((item) => (
                <button 
                    key={item}
                    onClick={() => scrollTo(item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""))}
                    className="text-sm font-medium text-slate-400 hover:text-white transition-colors relative group"
                >
                    {item}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all group-hover:w-full"></span>
                </button>
            ))}
            <a href={whatsappLink} target="_blank" className="ml-2 bg-green-500/20 text-green-400 p-2 rounded-full hover:bg-green-500 hover:text-white transition-all">
                <MessageCircle size={18} />
            </a>
        </nav>
      </div>

      {/* --- FONDO ANIMADO --- */}
      <div className="fixed inset-0 -z-10 h-full w-full bg-[#0f172a] bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
         <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] animate-pulse"></div>
         <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-20 relative z-10">
        
        {/* --- HERO SECTION --- */}
        <section id="inicio" className="min-h-[90vh] flex flex-col justify-center mb-20 pt-20">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex-1 space-y-8 order-2 md:order-1"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 text-xs font-medium text-green-400 bg-green-500/10 rounded-full border border-green-500/20 backdrop-blur-sm shadow-[0_0_10px_rgba(74,222,128,0.2)]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                Disponible para trabajar
              </div>

              <div className="space-y-2">
                  <h2 className="text-xl text-blue-400 font-medium tracking-wide">Hola, soy</h2>
                  <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight">
                    Emanuel Pastrana
                  </h1>
              </div>

              {/* Texto Cambiante */}
              <div className="h-8 md:h-10 overflow-hidden relative">
                  <AnimatePresence mode='wait'>
                      <motion.p
                          key={roleIndex}
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: -20, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="text-2xl md:text-3xl text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400 font-bold"
                      >
                          {roles[roleIndex]}
                      </motion.p>
                  </AnimatePresence>
              </div>
              
              <p className="text-lg md:text-xl text-slate-400 max-w-lg leading-relaxed border-l-4 border-blue-500/30 pl-4">
                Transformo ideas complejas en código limpio. Graduado de la UTN con pasión por crear experiencias digitales de alto impacto y automatizaciones eficientes.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href="https://www.linkedin.com/in/emanuelpastrana/" target="_blank" className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg transition-all shadow-lg shadow-blue-600/25">
                  <Linkedin size={20} /> LinkedIn
                </motion.a>
                
                <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href="/cv.pdf" download="CV-Emanuel-Pastrana.pdf" className="flex items-center gap-2 px-6 py-3 bg-slate-800/50 hover:bg-slate-700/50 text-white font-medium rounded-lg border border-slate-700 backdrop-blur-md">
                  <Download size={20} /> CV
                </motion.a>
                
                <div className="flex items-center gap-3 pl-4">
                    <a href="https://github.com/Emapastrana21" target="_blank" className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-full transition-all"><Github size={22}/></a>
                    <a href="mailto:emapastri@gmail.com" className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-full transition-all"><Mail size={22}/></a>
                </div>
              </div>
            </motion.div>

            {/* FOTO PERFIL ANIMADA */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8 }}
              className="relative group order-1 md:order-2"
            >
              <div className="absolute -inset-1 bg-gradient-to-tr from-blue-500 via-purple-500 to-pink-500 rounded-[2rem] blur opacity-30 group-hover:opacity-60 transition duration-1000 animate-pulse"></div>
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-[2rem] bg-slate-900 border border-slate-700/50 overflow-hidden shadow-2xl">
                 <img src="/perfil.jpeg" alt="Emanuel Pastrana" className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110" />
              </div>
            </motion.div>
          </div>
        </section>

        {/* --- PROYECTOS --- */}
        <section id="proyectos" className="mb-32 scroll-mt-24">
          <div className="flex items-center justify-between mb-12">
            <div>
                <h2 className="text-3xl md:text-4xl font-bold text-white flex items-center gap-3 mb-2">
                <Code2 className="text-blue-400" size={32} /> Proyectos Destacados
                </h2>
                <div className="h-1 w-20 bg-blue-500 rounded-full"></div>
            </div>
            <a href="https://github.com/Emapastrana21" target="_blank" className="hidden md:flex text-sm text-blue-400 hover:text-cyan-300 items-center gap-1 transition-colors font-medium">
              Ver todo en GitHub <ChevronRight size={16} />
            </a>
          </div>
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {projects.map((project, index) => (
              <motion.div 
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10, transition: { duration: 0.2 } }}
                onClick={() => openModal(project)}
                className="group relative bg-slate-900/40 backdrop-blur-md border border-white/5 hover:border-blue-500/30 p-5 rounded-2xl transition-all shadow-xl hover:shadow-blue-900/20 cursor-pointer flex flex-col h-full"
              >
                {/* Etiqueta Tipo */}
                <div className="flex justify-between items-start mb-4">
                    <span className="inline-block px-3 py-1 text-[10px] font-bold tracking-wider text-blue-300 uppercase bg-blue-500/10 rounded-full border border-blue-500/20 line-clamp-1">
                    {project.type}
                    </span>
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity text-white bg-blue-600 p-1.5 rounded-full shadow-lg transform translate-x-2 group-hover:translate-x-0">
                        <ExternalLink size={14} />
                    </div>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-3 flex-grow">
                  {project.description}
                </p>

                {/* Miniatura Inteligente */}
                <div className="w-full h-40 rounded-xl overflow-hidden bg-slate-950 border border-slate-800 relative shadow-inner mb-4 group-hover:shadow-blue-900/20 transition-all">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10 pointer-events-none"></div>
                  
                  {isVideo(project.images[0]) ? (
                     <video 
                        src={project.images[0]} 
                        autoPlay muted loop playsInline
                        className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-all duration-700"
                     />
                  ) : (
                     <img 
                        src={project.images[0]} 
                        alt={project.title} 
                        className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" 
                        onError={(e) => {e.currentTarget.style.display = 'none';}}
                     />
                  )}
                </div>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.slice(0, 3).map((tag, i) => (
                    <span key={i} className="px-2 py-1 text-xs font-medium text-slate-400 bg-slate-800/80 rounded border border-slate-700/50">
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && <span className="text-xs text-slate-500 py-1">+{project.tags.length - 3}</span>}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* --- EDUCACIÓN --- */}
        <motion.section 
            id="educacion"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-32 scroll-mt-24"
        >
            <h2 className="text-3xl font-bold text-white mb-10 flex items-center gap-3">
              <GraduationCap className="text-purple-400" /> Formación Académica
            </h2>
            
            <div className="bg-gradient-to-r from-slate-900/80 to-slate-900/40 backdrop-blur-md border border-white/5 p-8 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-purple-500/30 transition-all shadow-lg hover:shadow-purple-900/10 group">
                <div className="flex gap-4 items-start">
                    <div className="p-3 bg-purple-500/10 rounded-lg text-purple-400 group-hover:scale-110 transition-transform">
                        <Briefcase size={24} />
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">Tecnicatura Universitaria en Programación</h3>
                        <p className="text-lg text-slate-400">Universidad Tecnológica Nacional (UTN)</p>
                    </div>
                </div>
                <div className="text-right">
                    <span className="inline-block px-4 py-2 bg-purple-500/10 text-purple-300 border border-purple-500/20 rounded-lg font-medium text-sm shadow-[0_0_15px_rgba(168,85,247,0.1)]">
                        Graduado 🎓
                    </span>
                </div>
            </div>
        </motion.section>

        {/* --- SKILLS --- */}
        <section id="stack" className="mb-32 scroll-mt-24">
            <h2 className="text-3xl font-bold text-white mb-10 flex items-center gap-3">
              <Terminal className="text-cyan-400" /> Stack Tecnológico
            </h2>
            <motion.div 
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-2 md:grid-cols-4 gap-4"
            >
              {[
                { name: "JavaScript", desc: "ES6+, Async", color: "group-hover:border-yellow-500/50" },
                { name: "React / Next.js", desc: "Frontend Moderno", color: "group-hover:border-blue-500/50" },
                { name: "Node.js", desc: "Backend & API", color: "group-hover:border-green-500/50" },
                { name: "Python", desc: "Scripting & RPA", color: "group-hover:border-blue-400/50" },
                { name: "SQL", desc: "Bases de Datos", color: "group-hover:border-slate-500/50" },
                { name: "Java", desc: "Spring Boot", color: "group-hover:border-orange-500/50" },
                { name: "Tailwind", desc: "Estilos", color: "group-hover:border-cyan-500/50" },
                { name: "Git", desc: "Control versiones", color: "group-hover:border-red-500/50" },
              ].map((skill, i) => (
                <motion.div 
                    key={i}
                    variants={itemVariants}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className={`group p-5 bg-slate-800/30 border border-white/5 rounded-xl transition-all cursor-default backdrop-blur-sm hover:bg-slate-800/50 ${skill.color} hover:shadow-xl`}
                >
                  <div className="font-bold text-white text-lg mb-1">{skill.name}</div>
                  <div className="text-xs text-slate-500 font-medium group-hover:text-slate-300 transition-colors">{skill.desc}</div>
                </motion.div>
              ))}
            </motion.div>
        </section>

        {/* --- CTA / CONTACTO --- */}
        <section className="mb-20">
            <div className="bg-gradient-to-br from-blue-900/20 to-purple-900/20 border border-white/10 rounded-3xl p-10 text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">¿Tienes un proyecto en mente?</h2>
                <p className="text-slate-400 mb-8 max-w-xl mx-auto">
                    Estoy disponible para nuevos desafíos. Si buscas un desarrollador comprometido y con visión técnica, hablemos.
                </p>
                <div className="flex flex-col md:flex-row gap-4 justify-center">
                    <a href={whatsappLink} target="_blank" className="flex items-center justify-center gap-2 px-8 py-3 bg-green-600 hover:bg-green-500 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-green-500/30 transform hover:-translate-y-1">
                        <MessageCircle size={20} /> Contactar por WhatsApp
                    </a>
                    <a 
  href="https://mail.google.com/mail/?view=cm&fs=1&to=emapastri@gmail.com" 
  target="_blank" 
  rel="noopener noreferrer"
  className="flex items-center justify-center gap-2 px-8 py-3 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-xl transition-all border border-slate-600 hover:border-slate-500"
>
    <Send size={20} /> Enviar Correo
</a>
                </div>
            </div>
        </section>

        <footer className="pt-10 border-t border-slate-800/50 flex flex-col md:flex-row justify-between items-center gap-6 text-sm">
          <div className="text-slate-500">
            © 2026 Emanuel Pastrana.
          </div>
          <div className="text-slate-600 flex gap-4">
             <span>Next.js</span> • <span>Tailwind</span> • <span>Framer Motion</span>
          </div>
        </footer>
      </div>

      {/* --- MODAL MEJORADO --- */}
      <AnimatePresence>
      {selectedProject && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <motion.div 
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="bg-[#0f172a] border border-slate-700 rounded-2xl max-w-5xl w-full overflow-hidden shadow-2xl flex flex-col max-h-[90vh] relative"
            onClick={(e: any) => e.stopPropagation()} 
          >
            {/* AREA DE VISUALIZACIÓN */}
            <div className="relative h-[40vh] md:h-[60vh] w-full bg-black flex items-center justify-center group">
               
               <AnimatePresence mode='wait'>
                 {isVideo(selectedProject.images[currentImageIndex]) ? (
                    <motion.video 
                        key={currentImageIndex}
                        src={selectedProject.images[currentImageIndex]}
                        controls autoPlay muted loop
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="w-full h-full object-contain"
                    />
                 ) : (
                    <motion.img 
                        key={currentImageIndex}
                        src={selectedProject.images[currentImageIndex]} 
                        alt="Proyecto"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="w-full h-full object-contain"
                    />
                 )}
               </AnimatePresence>

               {/* Botón cerrar flotante */}
               <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 bg-black/40 hover:bg-red-500/80 text-white rounded-full backdrop-blur-md transition-all z-20"
               >
                 <X size={24} />
               </button>

               {/* Controles solo si hay más de 1 imagen */}
               {selectedProject.images.length > 1 && (
                 <>
                   <button onClick={prevImage} className="absolute left-4 p-3 bg-black/30 hover:bg-blue-600/80 text-white rounded-full backdrop-blur-md transition-all opacity-0 group-hover:opacity-100 hover:scale-110">
                     <ChevronLeft size={28} />
                   </button>
                   <button onClick={nextImage} className="absolute right-4 p-3 bg-black/30 hover:bg-blue-600/80 text-white rounded-full backdrop-blur-md transition-all opacity-0 group-hover:opacity-100 hover:scale-110">
                     <ChevronRight size={28} />
                   </button>
                   <div className="absolute bottom-4 flex gap-2 p-2 bg-black/30 rounded-full backdrop-blur-sm">
                     {selectedProject.images.map((_, idx) => (
                       <div key={idx} className={`h-1.5 rounded-full transition-all ${idx === currentImageIndex ? 'bg-blue-500 w-6' : 'bg-white/30 w-2'}`} />
                     ))}
                   </div>
                 </>
               )}
            </div>

            {/* INFO DEL PROYECTO */}
            <div className="p-6 md:p-8 bg-slate-900 border-t border-slate-800 flex flex-col md:flex-row gap-6 overflow-y-auto">
               <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                        <h3 className="text-2xl font-bold text-white">{selectedProject.title}</h3>
                        <span className="text-xs font-bold text-blue-400 uppercase border border-blue-400/30 px-2 py-0.5 rounded">
                            {selectedProject.type}
                        </span>
                    </div>
                    <p className="text-slate-300 leading-relaxed text-sm md:text-base">
                        {selectedProject.description}
                    </p>
               </div>
               
               <div className="md:w-1/3 flex flex-col gap-4">
                    <div className="flex flex-wrap gap-2">
                        {selectedProject.tags.map((tag, i) => (
                            <span key={i} className="px-2 py-1 text-xs font-medium text-slate-300 bg-slate-800 rounded border border-slate-700">
                            {tag}
                            </span>
                        ))}
                    </div>
                    <a 
                        href={selectedProject.link} 
                        target="_blank" 
                        className="flex items-center justify-center gap-2 px-6 py-3 bg-white text-slate-900 font-bold rounded-lg hover:bg-blue-50 transition-colors w-full"
                    >
                        <Github size={20} /> Ver Código
                    </a>
               </div>
            </div>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>

    </main>
  );
}