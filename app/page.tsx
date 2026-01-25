"use client";

import { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ExternalLink, Code2, Terminal, ChevronRight, MessageCircle, X, ChevronLeft, GraduationCap, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Definición de tipos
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

  // Efecto de texto cambiante (Typewriter)
  const roles = ["Desarrollador Full Stack", "Técnico Universitario (UTN)", "Creador de Soluciones Web"];
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // 👇 TU NÚMERO DE WHATSAPP
  const whatsappNumber = "5491126583267"; 
  const whatsappMessage = "Hola Emanuel, vi tu portafolio y me gustaría contactarte.";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  // Función auxiliar para saber si es video
  const isVideo = (url: string) => url.toLowerCase().endsWith('.mp4');

  // --- LISTA DE PROYECTOS ---
  const projects: Project[] = [
    {
        title: "Billetera Virtual / Homebanking",
        description: "Simulación completa de un sistema bancario digital. Permite realizar transferencias, pago de servicios, conversión de moneda y visualización de historial de movimientos con seguridad integrada.",
        tags: ["React", "Java / Spring", "MySQL", "Security"],
        link: "https://github.com/Emapastrana21", 
        type: "Proyecto Final / Completo",
        images: [
          "/proyectos/homebanking.mp4" // 🎥 AQUÍ ESTÁ EL VIDEO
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

  // Funciones del Modal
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

  return (
    <main className="min-h-screen bg-[#0f172a] text-slate-300 font-sans selection:bg-cyan-500/30 overflow-hidden relative">
      
      {/* FONDO ANIMADO */}
      <div className="fixed inset-0 -z-10 h-full w-full bg-[#0f172a] bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      
      <div className="fixed inset-0 -z-10 pointer-events-none">
         <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] animate-pulse"></div>
         <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-20 relative z-10">
        
        {/* HERO SECTION */}
        <section className="mb-32 flex flex-col md:flex-row items-center gap-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 space-y-6 order-2 md:order-1"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 text-xs font-medium text-green-400 bg-green-500/10 rounded-full border border-green-500/20 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Disponible para trabajar
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight">
              Hola, soy <br />
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text">
                Emanuel Pastrana
              </span>
            </h1>

            {/* Texto Cambiante */}
            <div className="h-8 md:h-10 overflow-hidden relative">
                <AnimatePresence mode='wait'>
                    <motion.p
                        key={roleIndex}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -20, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="text-xl md:text-2xl text-purple-300 font-medium"
                    >
                        {roles[roleIndex]}
                    </motion.p>
                </AnimatePresence>
            </div>
            
            <p className="text-lg md:text-xl text-slate-400 max-w-lg leading-relaxed">
              Transformo ideas complejas en código limpio. Graduado de la UTN con pasión por crear experiencias digitales de alto impacto.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href="https://www.linkedin.com/in/emanuelpastrana/" target="_blank" className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg transition-all shadow-lg shadow-blue-900/20">
                <Linkedin size={20} /> LinkedIn
              </motion.a>
              
              <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href="/cv.pdf" download="CV-Emanuel-Pastrana.pdf" className="flex items-center gap-2 px-6 py-3 bg-slate-800/50 hover:bg-slate-700/50 text-white font-medium rounded-lg border border-slate-700 backdrop-blur-md">
                <Download size={20} /> CV
              </motion.a>
              
              <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href={whatsappLink} target="_blank" className="flex items-center gap-2 px-6 py-3 font-medium rounded-lg border border-green-500/50 bg-green-500/10 text-green-400 hover:bg-green-500 hover:text-white transition-all">
                <MessageCircle size={20} /> WhatsApp
              </motion.a>
            </div>
            
            <div className="pt-2 flex gap-4 text-slate-500 text-sm">
                <a href="https://github.com/Emapastrana21" target="_blank" className="hover:text-white transition flex items-center gap-1"><Github size={16}/> GitHub</a>
                <a href="https://mail.google.com/mail/?view=cm&fs=1&to=emapastri@gmail.com" target="_blank" className="hover:text-white transition flex items-center gap-1"><Mail size={16}/> Email</a>
            </div>
          </motion.div>

          {/* FOTO PERFIL ANIMADA */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative group order-1 md:order-2"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur opacity-20 group-hover:opacity-40 transition duration-1000 animate-pulse"></div>
            <div className="relative w-40 h-40 md:w-60 md:h-60 rounded-full bg-slate-800/80 border-2 border-slate-700 overflow-hidden flex items-center justify-center backdrop-blur-sm shadow-2xl">
               <img src="/perfil.jpeg" alt="Emanuel Pastrana" className="w-full h-full object-cover" />
            </div>
          </motion.div>
        </section>

        {/* PROYECTOS ANIMADOS (CON SOPORTE DE VIDEO) */}
        <section className="mb-32">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-bold text-white flex items-center gap-3">
              <Code2 className="text-blue-400" /> Proyectos Destacados
            </h2>
            <a href="https://github.com/Emapastrana21" target="_blank" className="text-sm text-blue-400 hover:text-cyan-300 flex items-center gap-1 transition-colors">
              Ver repositorio <ChevronRight size={16} />
            </a>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                onClick={() => openModal(project)}
                className="group relative bg-slate-900/40 backdrop-blur-md border border-white/5 hover:border-blue-500/30 p-6 rounded-2xl transition-all shadow-xl hover:shadow-blue-900/20 cursor-pointer flex flex-col"
              >
                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity text-blue-400 bg-black/50 p-1 rounded-full z-20">
                  <ExternalLink size={18} />
                </div>
                
                <span className="inline-block px-3 py-1 mb-4 text-[10px] font-bold tracking-wider text-blue-400 uppercase bg-blue-900/20 rounded-full border border-blue-900/30 w-fit">
                  {project.type}
                </span>
                
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Miniatura Inteligente (Video o Imagen) */}
                <div className="mt-auto mb-4 w-full h-36 rounded-lg overflow-hidden bg-slate-950 border border-slate-800 relative shadow-inner">
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10 pointer-events-none"></div>
                  
                  {isVideo(project.images[0]) ? (
                     <video 
                        src={project.images[0]} 
                        autoPlay 
                        muted 
                        loop 
                        playsInline
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-700"
                     />
                  ) : (
                     <img 
                        src={project.images[0]} 
                        alt="" 
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" 
                        onError={(e) => {e.currentTarget.style.display = 'none';}}
                     />
                  )}
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {project.tags.slice(0, 3).map((tag, i) => (
                    <span key={i} className="px-2 py-1 text-xs font-medium text-slate-300 bg-slate-800/50 rounded border border-slate-700/50">
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && <span className="text-xs text-slate-500 py-1">+{project.tags.length - 3}</span>}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* EDUCACIÓN */}
        <motion.section 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-20"
        >
            <h2 className="text-3xl font-bold text-white mb-10 flex items-center gap-3">
              <GraduationCap className="text-purple-400" /> Formación Académica
            </h2>
            
            <div className="bg-gradient-to-r from-slate-900/60 to-purple-900/10 backdrop-blur-md border border-white/5 p-8 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-purple-500/30 transition-colors">
                <div>
                    <h3 className="text-2xl font-bold text-white mb-2">Tecnicatura Universitaria en Programación</h3>
                    <p className="text-lg text-slate-400">Universidad Tecnológica Nacional (UTN)</p>
                </div>
                <div className="text-right">
                    <span className="inline-block px-4 py-2 bg-purple-500/20 text-purple-300 border border-purple-500/30 rounded-lg font-medium text-sm shadow-[0_0_15px_rgba(168,85,247,0.15)]">
                        Graduado 🎓
                    </span>
                </div>
            </div>
        </motion.section>

        {/* SKILLS */}
        <section className="mb-20">
           <h2 className="text-3xl font-bold text-white mb-10 flex items-center gap-3">
              <Terminal className="text-cyan-400" /> Stack Tecnológico
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
  {[
    { name: "JavaScript", desc: "ES6+, Async", color: "border-yellow-500/20" },
    { name: "React / Next.js", desc: "Frontend Moderno", color: "border-blue-500/20" },
    { name: "Node.js", desc: "Backend & API", color: "border-green-500/20" },
    { name: "Python", desc: "Scripting", color: "border-blue-400/20" },
    { name: "SQL", desc: "Bases de Datos", color: "border-slate-500/20" },
    { name: "Java", desc: "Spring Boot", color: "border-orange-500/20" },
    { name: "Tailwind", desc: "Estilos", color: "border-cyan-500/20" },
    { name: "Git", desc: "Control versiones", color: "border-orange-500/20" },
  ].map((skill, i) => (
    <motion.div 
        key={i}
        // 👇 ESTAS 3 LINEAS SON LA MAGIA NUEVA
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: i * 0.05 }} // Aparecen rapidito uno tras otro
        viewport={{ once: true }} // Solo lo hace la primera vez que bajas
        // 👆 FIN DE LA MAGIA
        whileHover={{ scale: 1.05, backgroundColor: "rgba(30, 41, 59, 0.8)" }}
        className={`p-5 bg-slate-800/30 border ${skill.color} rounded-xl transition-all cursor-default backdrop-blur-sm`}
    >
      <div className="font-bold text-white text-lg mb-1">{skill.name}</div>
      <div className="text-xs text-slate-500 font-medium group-hover:text-slate-400">{skill.desc}</div>
    </motion.div>
  ))}
</div>
        </section>

        <footer className="pt-20 border-t border-slate-800/50 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-slate-500 text-sm text-center md:text-left">
            © 2026 Emanuel Pastrana. Desarrollado con Next.js, Tailwind y Framer Motion.
          </div>
        </footer>
      </div>

      {/* MODAL DE PROYECTO (SOPORTA VIDEO) */}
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
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-slate-900 border border-slate-700 rounded-2xl max-w-5xl w-full overflow-hidden shadow-2xl flex flex-col max-h-[95vh]"
            onClick={(e: any) => e.stopPropagation()} 
          >
            {/* AREA DE VISUALIZACIÓN (IMAGEN O VIDEO) */}
            <div className="relative h-64 md:h-[500px] w-full bg-black flex items-center justify-center">
               
               <AnimatePresence mode='wait'>
                 {isVideo(selectedProject.images[currentImageIndex]) ? (
                    <motion.video 
                        key={currentImageIndex}
                        src={selectedProject.images[currentImageIndex]}
                        controls
                        autoPlay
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
                        transition={{ duration: 0.2 }}
                        className="w-full h-full object-contain"
                    />
                 )}
               </AnimatePresence>

               <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-red-500/80 text-white rounded-full backdrop-blur-sm transition z-10"
               >
                 <X size={24} />
               </button>

               {/* Solo mostrar flechas si hay más de 1 imagen/video */}
               {selectedProject.images.length > 1 && (
                 <>
                   <button onClick={prevImage} className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 hover:bg-blue-600 text-white rounded-full backdrop-blur-sm transition hover:scale-110">
                     <ChevronLeft size={28} />
                   </button>

                   <button onClick={nextImage} className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 hover:bg-blue-600 text-white rounded-full backdrop-blur-sm transition hover:scale-110">
                     <ChevronRight size={28} />
                   </button>

                   <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 p-2 bg-black/30 rounded-full backdrop-blur-sm">
                     {selectedProject.images.map((_, idx) => (
                       <div key={idx} className={`w-2 h-2 rounded-full transition-all ${idx === currentImageIndex ? 'bg-blue-500 w-4' : 'bg-white/50'}`} />
                     ))}
                   </div>
                 </>
               )}
            </div>

            {/* INFO DEL PROYECTO */}
            <div className="p-8 overflow-y-auto bg-slate-900">
              <div className="flex justify-between items-start mb-4">
                 <div>
                  <span className="text-xs font-bold text-blue-400 uppercase tracking-wider border border-blue-400/30 px-2 py-1 rounded">
                    {selectedProject.type}
                  </span>
                  <h3 className="text-3xl font-bold text-white mt-3">
                    {selectedProject.title}
                  </h3>
                 </div>
              </div>
              
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                {selectedProject.description}
              </p>
              
              <div className="flex flex-col md:flex-row gap-4 items-center justify-between mt-auto border-t border-slate-800 pt-6">
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag, i) => (
                    <span key={i} className="px-3 py-1 text-sm font-medium text-slate-300 bg-slate-800 rounded-full border border-slate-700 shadow-sm">
                      {tag}
                    </span>
                  ))}
                </div>

                <a 
                  href={selectedProject.link} 
                  target="_blank" 
                  className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-semibold rounded-lg transition-all shadow-lg hover:shadow-blue-500/25 hover:-translate-y-1 w-full md:w-auto justify-center"
                >
                  <Github size={20} /> Ver Repositorio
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