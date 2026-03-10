'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  HelpCircle, Search, Book, MessageCircle, Video, FileText, 
  ChevronRight, ExternalLink, Mail, Phone, Clock
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

const faqs = [
  { q: 'Comment ajouter un nouvel utilisateur ?', a: 'Allez dans Utilisateurs > Cliquez sur "Nouveau" > Remplissez le formulaire avec les informations requises.' },
  { q: 'Comment valider un KYC ?', a: 'Dans la section KYC, examinez les documents soumis et cliquez sur le bouton de validation ou de rejet.' },
  { q: 'Comment modifier un service existant ?', a: 'Rendez-vous dans Services, trouvez le service et cliquez sur les 3 points > Modifier.' },
  { q: 'Comment exporter les donnees ?', a: 'Chaque section dispose d un bouton Exporter qui genere un fichier CSV ou Excel.' },
  { q: 'Comment gerer les abonnements ?', a: 'Dans Abonnements, vous pouvez voir tous les plans actifs et modifier le statut de chaque abonnement.' },
]

const guides = [
  { title: 'Guide de demarrage', desc: 'Apprenez les bases de l administration', icon: Book },
  { title: 'Gestion des utilisateurs', desc: 'CRUD complet sur les utilisateurs', icon: FileText },
  { title: 'Verification KYC', desc: 'Processus de validation des documents', icon: FileText },
  { title: 'Tutoriels video', desc: 'Guides visuels pas a pas', icon: Video },
]

export default function HelpPage() {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredFaqs = faqs.filter(faq => 
    faq.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.a.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }}
      className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6"
    >
      {/* Header */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
          <HelpCircle className="w-8 h-8 text-blue-600" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Centre d aide</h1>
        <p className="text-slate-500 max-w-xl mx-auto">Trouvez des reponses a vos questions et apprenez a utiliser la plateforme efficacement</p>
      </div>

      {/* Search */}
      <div className="max-w-2xl mx-auto mb-8">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <Input 
            placeholder="Rechercher dans l aide..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-12 py-6 text-lg"
          />
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {guides.map((guide, i) => (
          <Card key={i} className="hover:shadow-lg transition-shadow cursor-pointer group">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="p-3 rounded-xl bg-blue-100 mb-4">
                  <guide.icon className="w-6 h-6 text-blue-600" />
                </div>
                <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-blue-600 transition-colors" />
              </div>
              <h3 className="font-semibold mb-1">{guide.title}</h3>
              <p className="text-sm text-slate-500">{guide.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* FAQs */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Questions frequentes</CardTitle>
              <CardDescription>Les reponses aux questions les plus posees</CardDescription>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {filteredFaqs.map((faq, i) => (
                  <AccordionItem key={i} value={`item-${i}`}>
                    <AccordionTrigger className="text-left">{faq.q}</AccordionTrigger>
                    <AccordionContent className="text-slate-500">{faq.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
              {filteredFaqs.length === 0 && (
                <div className="text-center py-8">
                  <HelpCircle className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-500">Aucun resultat trouve</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Contact Support */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-emerald-600" />
                Contacter le support
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-slate-500">Notre equipe est disponible pour vous aider</p>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="w-4 h-4 text-slate-400" />
                  <span>support@hublots.com</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Phone className="w-4 h-4 text-slate-400" />
                  <span>+237 6XX XXX XXX</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Clock className="w-4 h-4 text-slate-400" />
                  <span>Lun-Ven, 8h-18h</span>
                </div>
              </div>
              <Button className="w-full bg-emerald-600">
                <MessageCircle className="w-4 h-4 mr-2" />Ouvrir un ticket
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Book className="w-5 h-5 text-purple-600" />
                Documentation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-500 mb-4">Consultez notre documentation complete</p>
              <Button variant="outline" className="w-full">
                <ExternalLink className="w-4 h-4 mr-2" />Voir la documentation
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </motion.div>
  )
}