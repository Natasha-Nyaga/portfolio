import { Button } from "@/components/ui/button";
import { Mail, Github, Linkedin, Twitter } from "lucide-react";

const Contact = () => {
  const socials = [
	{
	  icon: Github,
	  href: "https://github.com/Natasha-Nyaga", // Replace with your GitHub username if different
	  label: "GitHub"
	},
	{
	  icon: Linkedin,
	  href: "https://www.linkedin.com/in/natasha-nyaga-193008256/", // Replace with your LinkedIn profile if different
	  label: "LinkedIn"
	}
  ];

  return (
	<section id="contact" className="py-32 relative">
	  <div className="container mx-auto px-6">
		<div className="max-w-2xl mx-auto text-center">
		  <p className="text-primary font-mono text-sm uppercase tracking-[0.2em] mb-4">
			{/* get_in_touch */}
		  </p>
		  <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
			Let's <span className="text-primary text-glow">Connect</span>
		  </h2>
		  <p className="text-muted-foreground mb-10 text-lg">
			Have a project in mind or just want to chat? I'm always open to discussing new opportunities and ideas.
		  </p>
		  <a
			href="mailto:wachukanyaga@gmail.com"
			className="inline-block mb-12"
			aria-label="Email"
		  >
			<Button variant="cyber" size="lg">
			  <Mail size={18} /> wachukanyaga@gmail.com
			</Button>
		  </a>
		  <div className="flex items-center justify-center gap-6">
			{socials.map((social) => (
			  <a
				key={social.label}
				href={social.href}
				className="w-12 h-12 border border-primary/30 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary hover:box-glow transition-all duration-300"
				aria-label={social.label}
			  >
				<social.icon size={20} />
			  </a>
			))}
		  </div>
		</div>
	  </div>
	</section>
  );
};

export default Contact;