import { Bot, Shield, Zap, Users, Terminal, Star, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export default function Home() {
  const commands = [
    { name: '/ban', description: 'Bane um membro do servidor', category: 'Moderação' },
    { name: '/kick', description: 'Expulsa um membro do servidor', category: 'Moderação' },
    { name: '/timeout', description: 'Coloca um membro em timeout', category: 'Moderação' },
    { name: '/clear', description: 'Limpa mensagens do canal', category: 'Moderação' },
    { name: '/serverinfo', description: 'Mostra informações do servidor', category: 'Utilidades' },
    { name: '/userinfo', description: 'Mostra informações de um usuário', category: 'Utilidades' },
    { name: '/ping', description: 'Verifica a latência do bot', category: 'Utilidades' },
    { name: '/avatar', description: 'Mostra o avatar de um usuário', category: 'Diversão' },
  ]

  const features = [
    {
      icon: Shield,
      title: 'Moderação Completa',
      description: 'Sistema robusto de moderação com ban, kick, timeout e limpeza de mensagens',
    },
    {
      icon: Zap,
      title: 'Alta Performance',
      description: 'Otimizado para servidores grandes com milhares de membros',
    },
    {
      icon: Users,
      title: 'Gerenciamento de Membros',
      description: 'Ferramentas avançadas para gerenciar e monitorar membros',
    },
    {
      icon: Terminal,
      title: 'Comandos Slash',
      description: 'Interface moderna com comandos slash nativos do Discord',
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      {/* Header */}
      <header className="border-b border-border/40 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Bot className="w-6 h-6 text-primary" />
            </div>
            <span className="font-bold text-xl text-foreground">ServerBot</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#commands" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Comandos
            </a>
            <a href="#setup" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Setup
            </a>
            <Button size="sm">Adicionar ao Discord</Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-24 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="mb-6 bg-primary/10 text-primary border-primary/20">
            Bot para Servidores Grandes
          </Badge>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent">
            Gerenciamento Profissional para seu Servidor
          </h1>
          <p className="text-xl text-muted-foreground mb-8 text-balance max-w-2xl mx-auto">
            Bot completo com comandos slash modernos, sistema de moderação avançado e performance otimizada para
            servidores com milhares de membros
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-base">
              Adicionar ao Discord
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button size="lg" variant="outline" className="text-base">
              Ver Documentação
            </Button>
          </div>
          <div className="mt-12 flex items-center justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span>
                <strong className="text-foreground">10K+</strong> servidores
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-primary" />
              <span>
                <strong className="text-foreground">500K+</strong> usuários
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-balance">
            Recursos Poderosos para Grandes Servidores
          </h2>
          <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto text-balance">
            Ferramentas profissionais de moderação e gerenciamento com performance otimizada
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="border-border/50 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                  <CardDescription className="text-base">{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Commands Section */}
      <section id="commands" className="container mx-auto px-4 py-24 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-balance">Comandos Disponíveis</h2>
          <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto text-balance">
            Comandos slash modernos e intuitivos para facilitar a administração
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {commands.map((command, index) => (
              <Card key={index} className="border-border/50 bg-card hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <code className="text-sm font-mono text-primary bg-primary/10 px-2 py-1 rounded">
                      {command.name}
                    </code>
                    <Badge variant="outline" className="text-xs">
                      {command.category}
                    </Badge>
                  </div>
                  <CardDescription>{command.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Setup Section */}
      <section id="setup" className="container mx-auto px-4 py-24">
        <div className="max-w-3xl mx-auto">
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-2xl">Código do Bot</CardTitle>
              <CardDescription>
                Bot completo pronto para usar. Basta adicionar seu token e rodar!
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-muted/50 rounded-lg p-4 border border-border/50">
                <p className="text-sm text-muted-foreground mb-4">
                  Todos os arquivos do bot estão incluídos neste projeto:
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-primary" />
                    <code className="text-foreground">bot/index.ts</code> - Arquivo principal do bot
                  </li>
                  <li className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-primary" />
                    <code className="text-foreground">bot/commands/</code> - Todos os comandos slash
                  </li>
                  <li className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-primary" />
                    <code className="text-foreground">bot/events/</code> - Event handlers
                  </li>
                </ul>
                <div className="mt-6 pt-6 border-t border-border/50">
                  <p className="text-sm font-medium mb-2">Configuração:</p>
                  <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
                    <li>Adicione a variável de ambiente DISCORD_TOKEN</li>
                    <li>O bot registrará os comandos slash automaticamente</li>
                    <li>Convide o bot para seu servidor</li>
                  </ol>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-12">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>Bot do Discord criado para servidores grandes • Todos os comandos otimizados para performance</p>
        </div>
      </footer>
    </div>
  )
}
