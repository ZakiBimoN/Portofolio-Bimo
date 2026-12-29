import Lanyard from '../components/Lanyard';
import Statistik from '../components/Statistik';
import Comments from '../components/Comments';
import Geser from '../components/Geser';
import Projects from '../components/Projects';
import Muncul from '../components/Muncul';
import { supabase } from '../lib/supabase';
import { profile as me } from '../lib/profile';
import Latar from '../components/Latar';
import BugHunt from '../components/BugHunt';

export const dynamic = 'force-dynamic';

const devicon = 'https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons';
const icons = {
  PHP: 'php/php', Laravel: 'laravel/laravel', MySQL: 'mysql/mysql',
  'Next.js': 'nextjs/nextjs', Python: 'python/python', Docker: 'docker/docker',
  GitHub: 'github/github', Figma: 'figma/figma', SQL: 'azuresqldatabase/azuresqldatabase',
  JavaScript: 'javascript/javascript', HTML: 'html5/html5', CSS: 'css3/css3',
};

export default async function Home() {
  const { data: projects } = await supabase.from('projects').select().order('id');
  const { data: careers } = await supabase.from('careers').select().order('id');
  const work = projects || [];

  return (
    <>
      <Latar />
      <Muncul />
      <nav>
        <b>{me.initials}</b>
        <div><a href="#home">Home</a><a href="#career">Career</a><a href="#portfolio">Portofolio</a><a href="#contact">Contact</a></div>
        <a className="ig" href={me.instagram} target="_blank" rel="noreferrer">
          <img src="https://cdn.jsdelivr.net/npm/simple-icons@13.0.0/icons/instagram.svg" alt="Instagram" width={16} height={16} />
          @za_k_bimm
        </a>
      </nav>
      <main>
        <header id="home">
          <div>
            <h1>Halo, saya <b>{me.name}</b>, <span>{me.title}</span></h1>
            <a className="button" href="#portfolio">Portofolio →</a>
          </div>
          <Lanyard name={me.initials} />
        </header>

        <Statistik />

        <section className="center">
          <small>Tentang</small>
          <h2 className="pixel">About Me</h2>
          <p>Saya memiliki ketertarikan pada teknologi, pengembangan web, dan dunia kreatif. Dalam bidang teknologi, saya berfokus membangun website dengan fitur yang fungsional, tampilan yang menarik, serta pengalaman pengguna yang mudah dipahami. 
             Saya terbiasa mengeksplorasi teknologi, menyelesaikan permasalahan, dan mengembangkan solusi melalui berbagai project. 
             Di sisi lain, melalui Haveavision.brand, saya menyalurkan kreativitas di bidang fashion dengan menuangkan ide dan konsep visual melalui seni lukis pada pakaian. 
             Perpaduan kedua bidang ini membentuk saya menjadi pribadi yang teliti, kreatif, terbuka terhadap hal baru, dan selalu berusaha menghasilkan karya yang memiliki fungsi, karakter, serta nilai tersendiri.</p>
          <a className="button" href="/cv.pdf" download>↓ Download CV</a>
          <div className="doodle">☁</div>
          <div className="polaroids" tabIndex={0}>
            <figure>
              <div className="photo" style={{ backgroundImage: 'url(/bimo3.jpeg)' }} />
              <figcaption>Halo!</figcaption>
            </figure>
            <figure>
              <div className="photo" style={{ backgroundImage: 'url(/bimo1.jpeg)' }} />
              <figcaption>Yap, that&apos;s me!</figcaption>
            </figure>
          </div>
          <div className="doodle">☺</div>
        </section>

        <section id="career">
          <small>Active career</small>
          <h2 className="pixel">Experience <span>Career</span></h2>
          {careers?.map((c) => (
            <div className="job" key={c.id} tabIndex={0}>
              <small>{c.period}</small>
              <div>
                <h3>{c.role} {c.period.includes('Sekarang') && <em>AKTIF</em>}</h3>
                <p>{c.place}</p>
                {c.description && <p className="ket">{c.description}</p>}
              </div>
            </div>
          ))}
        </section>

        <section id="portfolio" className="center">
          <small>Tools</small>
          <Geser>
            {[...me.tools, ...me.tools, ...me.tools, ...me.tools].map((t, i) => (
              <span className="tool" key={i} title={t}>
                <img src={`${devicon}/${icons[t]}-original.svg`} alt={t} width={44} height={44} draggable={false} />
              </span>
            ))}
          </Geser>

          <small>Kemampuan</small>
          <h2 className="pixel">SOFT SKILL</h2>
          <div className="skills">
            {[
              ['💡', 'Problem Solving', 'Mampu menganalisis permasalahan dalam pengembangan aplikasi, mengidentifikasi penyebab error, serta mencari solusi yang tepat agar sistem berjalan sesuai kebutuhan.'],
              ['🤝', 'Team Work', 'Mampu bekerja sama dengan tim, terbuka terhadap masukan, serta menyesuaikan proses pengembangan dengan kebutuhan dan tujuan bersama.'],
              ['💬', 'Komunikasi', 'Mampu memahami kebutuhan pengguna, berdiskusi mengenai pengembangan fitur, serta menyampaikan informasi teknis dengan jelas dan mudah dipahami.'],
              ['🎨', 'Kreativitas', 'Memiliki ketertarikan dalam merancang tampilan dan mengembangkan fitur aplikasi yang fungsional, menarik, serta memberikan pengalaman penggunaan yang baik.'],
              ['⏱️', 'Manajemen Waktu', 'Mampu mengatur prioritas pekerjaan, membagi waktu antara tanggung jawab akademik dan project pengembangan, serta menjaga progres agar sesuai target.'],
              ['🚀', 'Mau Belajar', 'Memiliki inisiatif untuk mempelajari teknologi baru melalui praktik langsung, mengeksplorasi solusi teknis, dan mengembangkan kemampuan mengikuti kebutuhan project.'],
            ].map(([ikon, judul, isi]) => (
              <div className="skill" key={judul}>
                <span>{ikon}</span>
                <h3>{judul}</h3>
                <p>{isi}</p>
              </div>
            ))}
          </div>

          <small>Selected work</small>
          <h2 className="pixel">PROJECT</h2>
          <Projects work={work} />
        </section>

        <BugHunt />

        <Comments />

        <section id="contact">
          <div className="phone">
            <div className="screen"><small>{me.initials}</small><p>Hubungi saya lewat email</p><b>{me.email}</b></div>
            <div className="socials">
              <a href={me.whatsapp}>WhatsApp</a><a href={me.instagram}>Instagram</a><a href={me.linkedin}>LinkedIn</a>
            </div>
            <a className="button orange" href={`mailto:${me.email}`}>✉ Contact Me</a>
          </div>
        </section>
      </main>
    </>
  );
}