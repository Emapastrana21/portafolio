"use client";

import { useState } from 'react';
import { Github, Linkedin, Mail, ExternalLink, Code2, Terminal, ChevronRight, User, MessageCircle, X, ChevronLeft, GraduationCap, Download } from 'lucide-react';

// Definimos el tipo para un proyecto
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

  // 👇 TU NÚMERO DE WHATSAPP
  const whatsappNumber = "+5491126583267"; 
  const whatsappMessage = "Hola Emanuel, vi tu portafolio y me gustaría contactarte.";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  // Función para abrir el modal y resetear el índice de la foto a 0
  const openModal = (project: Project) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
  };

  // Funciones para pasar fotos
  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedProject) return;
    setCurrentImageIndex((prev) => (prev + 1) % selectedProject.images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedProject) return;
    setCurrentImageIndex((prev) => (prev - 1 + selectedProject.images.length) % selectedProject.images.length);
  };

  const projects: Project[] = [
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
        "/proyectos/radio-3.jpeg",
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

  return (
    <main className="min-h-screen bg-[#0f172a] text-slate-300 font-sans selection:bg-cyan-500/30 overflow-hidden relative">
      
      {/* FONDO AMBIENTAL */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[100px] opacity-40 animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[100px] opacity-30"></div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-20 relative z-10">
        
        {/* HERO SECTION */}
        <section className="mb-32 flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1 space-y-6 order-2 md:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 text-xs font-medium text-green-400 bg-green-500/10 rounded-full border border-green-500/20 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Disponible para trabajar
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight">
              Hola, soy <br />
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 text-transparent bg-clip-text">
                Emanuel Pastrana
              </span>
            </h1>
            
            {/* 👇 AQUÍ AGREGUÉ LO DE LA UTN */}
            <p className="text-lg md:text-xl text-slate-400 max-w-lg leading-relaxed">
              Desarrollador Full Stack. <strong>Técnico Universitario en Programación (UTN).</strong> Transformo ideas complejas en código limpio y eficiente.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <a href="https://www.linkedin.com/in/emanuelpastrana/" target="_blank" className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg transition-all shadow-lg shadow-blue-900/20 hover:shadow-blue-900/40 hover:-translate-y-1">
                <Linkedin size={20} /> LinkedIn
              </a>
              
              {/* 👇 BOTÓN NUEVO DE CV */}
              <a href="/cv.pdf" download="CV-Emanuel-Pastrana.pdf" className="flex items-center gap-2 px-6 py-3 bg-slate-800/50 hover:bg-slate-700/50 text-white font-medium rounded-lg border border-slate-700 backdrop-blur-md transition-all hover:-translate-y-1 hover:border-slate-500">
                <Download size={20} /> CV
              </a>
              
              <a href={whatsappLink} target="_blank" className="flex items-center gap-2 px-6 py-3 font-medium rounded-lg border border-green-500/50 bg-green-500/10 text-green-400 hover:bg-green-500 hover:text-white transition-all hover:-translate-y-1">
                <MessageCircle size={20} /> WhatsApp
              </a>
            </div>
            
            <div className="pt-2 flex gap-4 text-slate-500 text-sm">
                <a href="https://github.com/Emapastrana21" target="_blank" className="hover:text-white transition flex items-center gap-1"><Github size={16}/> GitHub</a>
                <a href="https://mail.google.com/mail/?view=cm&fs=1&to=emapastri@gmail.com" target="_blank" className="hover:text-white transition flex items-center gap-1"><Mail size={16}/> Email</a>
            </div>
          </div>

          <div className="relative group order-1 md:order-2">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative w-40 h-40 md:w-56 md:h-56 rounded-full bg-slate-800/80 border-2 border-slate-700 overflow-hidden flex items-center justify-center backdrop-blur-sm">
               {/* Asegúrate de tener perfil.jpg en public */}
               <img src="/perfil.jpeg" alt="Emanuel Pastrana" className="w-full h-full object-cover" />
            </div>
          </div>
        </section>

        {/* PROYECTOS */}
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
              <div 
                key={index} 
                onClick={() => openModal(project)}
                className="group relative bg-slate-900/40 backdrop-blur-md border border-white/5 hover:border-blue-500/30 p-8 rounded-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-900/10 cursor-pointer flex flex-col"
              >
                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity text-blue-400">
                  <ExternalLink size={20} />
                </div>
                
                <span className="inline-block px-3 py-1 mb-4 text-[10px] font-bold tracking-wider text-blue-400 uppercase bg-blue-900/20 rounded-full border border-blue-900/30 w-fit">
                  {project.type}
                </span>
                
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-3">
                  {project.description}
                </p>

                {/* Miniatura de imagen */}
                <div className="mt-auto mb-4 w-full h-32 rounded-lg overflow-hidden bg-slate-950 border border-slate-800 relative">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                  <img src={project.images[0]} alt="" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="px-2 py-1 text-xs font-medium text-slate-300 bg-slate-800/50 rounded border border-slate-700/50">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 👇 SECCIÓN NUEVA: EDUCACIÓN */}
        <section className="mb-20">
            <h2 className="text-3xl font-bold text-white mb-10 flex items-center gap-3">
              <GraduationCap className="text-purple-400" /> Formación Académica
            </h2>
            
            <div className="bg-slate-900/40 backdrop-blur-md border border-white/5 p-8 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-purple-500/30 transition-colors hover:bg-slate-800/40">
                <div>
                    <h3 className="text-2xl font-bold text-white mb-2">Tecnicatura Universitaria en Programación</h3>
                    <p className="text-lg text-slate-400">Universidad Tecnológica Nacional (UTN)</p>
                </div>
                <div className="text-right">
                    <span className="inline-block px-4 py-2 bg-purple-900/20 text-purple-300 border border-purple-500/30 rounded-lg font-medium text-sm shadow-[0_0_15px_rgba(168,85,247,0.15)]">
                        Graduado
                    </span>
                </div>
            </div>
        </section>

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
                { name: "Tailwind", desc: "Estilos", color: "border-cyan-500/20" },
                { name: "Git", desc: "Control versiones", color: "border-orange-500/20" },
                { name: "Socket.IO", desc: "Tiempo Real", color: "border-purple-500/20" },
              ].map((skill, i) => (
                <div key={i} className={`p-5 bg-slate-800/30 border ${skill.color} hover:border-opacity-100 hover:bg-slate-800/60 rounded-xl transition-all cursor-default backdrop-blur-sm`}>
                  <div className="font-bold text-white text-lg mb-1">{skill.name}</div>
                  <div className="text-xs text-slate-500 font-medium group-hover:text-slate-400">{skill.desc}</div>
                </div>
              ))}
            </div>
        </section>

        <footer className="pt-20 border-t border-slate-800/50 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-slate-500 text-sm text-center md:text-left">
            © 2025 Emanuel Pastrana.<br className="hidden md:block"/> Desarrollado con Next.js y Tailwind CSS.
          </div>
        </footer>
      </div>

      {/* MODAL DE PROYECTO CON CARRUSEL */}
      {selectedProject && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSelectedProject(null)}
        >
          <div 
            className="bg-slate-900 border border-slate-700 rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* AREA DE IMAGEN (CARRUSEL) */}
            <div className="relative h-64 md:h-[450px] w-full bg-black flex items-center justify-center">
               
               <img 
                 src={selectedProject.images[currentImageIndex]} 
                 alt={`${selectedProject.title} imagen ${currentImageIndex + 1}`} 
                 className="w-full h-full object-contain"
               />

               <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black/80 text-white rounded-full backdrop-blur-sm transition z-10"
               >
                 <X size={24} />
               </button>

               <button 
                 onClick={prevImage}
                 className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 hover:bg-blue-600 text-white rounded-full backdrop-blur-sm transition hover:scale-110"
               >
                 <ChevronLeft size={28} />
               </button>

               <button 
                 onClick={nextImage}
                 className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 hover:bg-blue-600 text-white rounded-full backdrop-blur-sm transition hover:scale-110"
               >
                 <ChevronRight size={28} />
               </button>

               <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                 {selectedProject.images.map((_, idx) => (
                   <div 
                     key={idx}
                     className={`w-2 h-2 rounded-full transition-all ${idx === currentImageIndex ? 'bg-blue-500 w-4' : 'bg-white/50'}`}
                   />
                 ))}
               </div>
            </div>

            {/* INFO DEL PROYECTO */}
            <div className="p-8 overflow-y-auto">
              <div className="flex justify-between items-start mb-4">
                 <div>
                  <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">
                    {selectedProject.type}
                  </span>
                  <h3 className="text-2xl font-bold text-white mt-2">
                    {selectedProject.title}
                  </h3>
                 </div>
              </div>
              
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                {selectedProject.description}
              </p>
              
              <div className="flex flex-col md:flex-row gap-4 items-center justify-between mt-auto">
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag, i) => (
                    <span key={i} className="px-3 py-1 text-sm font-medium text-slate-300 bg-slate-800 rounded-full border border-slate-700">
                      {tag}
                    </span>
                  ))}
                </div>

                <a 
                  href={selectedProject.link} 
                  target="_blank" 
                  className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg transition-all shadow-lg shadow-blue-900/20 hover:shadow-blue-900/40 hover:-translate-y-1 w-full md:w-auto justify-center"
                >
                  <Github size={20} /> Ver Código
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

    </main>
  );
}