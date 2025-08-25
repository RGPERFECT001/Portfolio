import { Card } from '@/components/ui/card';
import { Brain, Code, Zap, Target } from 'lucide-react';

const AboutSection = () => {
  const skills = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: "Machine Learning",
      description: "Advanced AI model development and neural network architectures"
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: "Full-Stack Development",
      description: "Modern web applications with cutting-edge technologies"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "AI Integration",
      description: "Seamlessly integrating AI capabilities into real-world solutions"
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Problem Solving",
      description: "Analytical thinking and innovative approach to complex challenges"
    }
  ];

  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-orbitron font-bold mb-6">
            <span className="text-neural">About Me</span>
          </h2>
          <div className="neural-lines w-32 mx-auto mb-8"></div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            I'm a passionate AI developer dedicated to pushing the boundaries of what's possible 
            with artificial intelligence. My expertise spans machine learning, neural networks, 
            and full-stack development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {skills.map((skill, index) => (
            <Card 
              key={index}
              className="p-6 bg-card border-border hover:border-primary/50 transition-all duration-300 hover:glow-primary group"
            >
              <div className="text-primary mb-4 group-hover:text-electric transition-colors">
                {skill.icon}
              </div>
              <h3 className="font-orbitron font-semibold text-lg mb-3 text-foreground">
                {skill.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {skill.description}
              </p>
            </Card>
          ))}
        </div>

        {/* Experience Timeline */}
        <div className="bg-card border border-border rounded-lg p-8 glow-primary">
          <h3 className="font-orbitron font-bold text-2xl mb-8 text-center">
            <span className="text-neural">My Journey</span>
          </h3>
          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <div className="w-4 h-4 bg-primary rounded-full mt-2 glow-primary"></div>
              <div>
                <h4 className="font-semibold text-lg text-foreground">AI Research & Development</h4>
                <p className="text-accent font-medium">Present</p>
                <p className="text-muted-foreground mt-2">
                  Developing cutting-edge AI solutions and exploring the latest advancements in machine learning
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-4 h-4 bg-secondary rounded-full mt-2 glow-purple"></div>
              <div>
                <h4 className="font-semibold text-lg text-foreground">Full-Stack Engineering</h4>
                <p className="text-secondary font-medium">2023</p>
                <p className="text-muted-foreground mt-2">
                  Building scalable web applications and integrating AI capabilities into user-facing products
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-4 h-4 bg-accent rounded-full mt-2 glow-electric"></div>
              <div>
                <h4 className="font-semibold text-lg text-foreground">Tech Innovation</h4>
                <p className="text-accent font-medium">2022</p>
                <p className="text-muted-foreground mt-2">
                  Started my journey in AI development, focusing on neural networks and machine learning algorithms
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;