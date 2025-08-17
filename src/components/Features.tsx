import { Target, TrendingUp, Users, Calendar, Award, BarChart3 } from 'lucide-react'

const features = [
  {
    icon: Target,
    title: 'Smart Goal Setting',
    description: 'Set SMART goals with our intuitive interface and track your progress in real-time.'
  },
  {
    icon: TrendingUp,
    title: 'Progress Analytics',
    description: 'Visualize your journey with detailed charts and insights into your performance.'
  },
  {
    icon: Users,
    title: 'Accountability Partners',
    description: 'Connect with partners who will keep you motivated and on track.'
  },
  {
    icon: Calendar,
    title: 'Schedule Management',
    description: 'Plan your activities and milestones with our integrated calendar system.'
  },
  {
    icon: Award,
    title: 'Achievement System',
    description: 'Earn badges and rewards as you hit your milestones and complete goals.'
  },
  {
    icon: BarChart3,
    title: 'Detailed Reports',
    description: 'Generate comprehensive reports to analyze your productivity patterns.'
  }
]

export function Features() {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Everything You Need to Succeed
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Our comprehensive platform provides all the tools you need to set, track, 
            and achieve your most important goals.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-gray-50 p-6 rounded-xl hover:shadow-lg transition-shadow">
              <feature.icon className="h-12 w-12 text-primary-500 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
