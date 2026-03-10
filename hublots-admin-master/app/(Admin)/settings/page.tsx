'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Settings, User, Bell, Shield, Palette, Globe, Key, 
  Save, Camera, Mail, Phone, Building
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

export default function SettingsPage() {
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    newUser: true,
    newService: true,
    kycPending: true,
    payments: true,
  })

  const [activeTab, setActiveTab] = useState('profile')

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }}
      className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Settings className="w-6 h-6 text-slate-600" />
            Parametres
          </h1>
          <p className="text-slate-500">Configurez votre espace d administration</p>
        </div>
        <Button className="bg-blue-600">
          <Save className="w-4 h-4 mr-2" />Enregistrer
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 border-b">
        {[
          { id: 'profile', label: 'Profil', icon: User },
          { id: 'notifications', label: 'Notifications', icon: Bell },
          { id: 'security', label: 'Securite', icon: Shield },
          { id: 'appearance', label: 'Apparence', icon: Palette },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 border-b-2 transition-colors ${
              activeTab === tab.id 
                ? 'border-blue-600 text-blue-600' 
                : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            <tab.icon className="w-4 h-4" />{tab.label}
          </button>
        ))}
      </div>

      {/* Profile Tab */}
      {activeTab === 'profile' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>Photo de profil</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center">
              <Avatar className="w-32 h-32 mb-4">
                <AvatarImage src="" />
                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white text-3xl">AD</AvatarFallback>
              </Avatar>
              <Button variant="outline" size="sm">
                <Camera className="w-4 h-4 mr-2" />Changer la photo
              </Button>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Informations personnelles</CardTitle>
              <CardDescription>Mettez a jour vos informations</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Prenom</Label>
                  <Input placeholder="John" />
                </div>
                <div className="space-y-2">
                  <Label>Nom</Label>
                  <Input placeholder="Doe" />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="flex items-center gap-2"><Mail className="w-4 h-4" />Email</Label>
                <Input type="email" placeholder="admin@hublots.com" />
              </div>
              <div className="space-y-2">
                <Label className="flex items-center gap-2"><Phone className="w-4 h-4" />Telephone</Label>
                <Input placeholder="+237 6XX XXX XXX" />
              </div>
              <div className="space-y-2">
                <Label className="flex items-center gap-2"><Building className="w-4 h-4" />Role</Label>
                <Input value="Administrateur" disabled />
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Notifications Tab */}
      {activeTab === 'notifications' && (
        <Card>
          <CardHeader>
            <CardTitle>Preferences de notification</CardTitle>
            <CardDescription>Choisissez comment vous souhaitez etre notifie</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-medium mb-4">Canaux de notification</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div><p className="font-medium">Notifications par email</p><p className="text-sm text-slate-500">Recevez les alertes par email</p></div>
                  <Switch checked={notifications.email} onCheckedChange={(v) => setNotifications({...notifications, email: v})} />
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div><p className="font-medium">Notifications push</p><p className="text-sm text-slate-500">Notifications dans le navigateur</p></div>
                  <Switch checked={notifications.push} onCheckedChange={(v) => setNotifications({...notifications, push: v})} />
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div><p className="font-medium">SMS</p><p className="text-sm text-slate-500">Alertes importantes par SMS</p></div>
                  <Switch checked={notifications.sms} onCheckedChange={(v) => setNotifications({...notifications, sms: v})} />
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-medium mb-4">Types d alertes</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div><p className="font-medium">Nouveaux utilisateurs</p><p className="text-sm text-slate-500">Quand un nouvel utilisateur s inscrit</p></div>
                  <Switch checked={notifications.newUser} onCheckedChange={(v) => setNotifications({...notifications, newUser: v})} />
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div><p className="font-medium">KYC en attente</p><p className="text-sm text-slate-500">Nouvelles demandes de verification</p></div>
                  <Switch checked={notifications.kycPending} onCheckedChange={(v) => setNotifications({...notifications, kycPending: v})} />
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div><p className="font-medium">Paiements</p><p className="text-sm text-slate-500">Transactions et revenus</p></div>
                  <Switch checked={notifications.payments} onCheckedChange={(v) => setNotifications({...notifications, payments: v})} />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Security Tab */}
      {activeTab === 'security' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Key className="w-5 h-5" />Changer le mot de passe</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Mot de passe actuel</Label>
                <Input type="password" />
              </div>
              <div className="space-y-2">
                <Label>Nouveau mot de passe</Label>
                <Input type="password" />
              </div>
              <div className="space-y-2">
                <Label>Confirmer le mot de passe</Label>
                <Input type="password" />
              </div>
              <Button className="w-full">Mettre a jour</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Shield className="w-5 h-5" />Authentification a deux facteurs</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-slate-500">Ajoutez une couche de securite supplementaire</p>
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                <div>
                  <p className="font-medium">2FA par SMS</p>
                  <p className="text-sm text-slate-500">Non active</p>
                </div>
                <Button variant="outline">Activer</Button>
              </div>
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                <div>
                  <p className="font-medium">Application Authenticator</p>
                  <p className="text-sm text-slate-500">Non active</p>
                </div>
                <Button variant="outline">Configurer</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Appearance Tab */}
      {activeTab === 'appearance' && (
        <Card>
          <CardHeader>
            <CardTitle>Personnalisation</CardTitle>
            <CardDescription>Personnalisez l apparence de votre interface</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>Theme</Label>
              <Select defaultValue="light">
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Choisir un theme" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">Clair</SelectItem>
                  <SelectItem value="dark">Sombre</SelectItem>
                  <SelectItem value="system">Systeme</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="flex items-center gap-2"><Globe className="w-4 h-4" />Langue</Label>
              <Select defaultValue="fr">
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Choisir une langue" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fr">Francais</SelectItem>
                  <SelectItem value="en">English</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Fuseau horaire</Label>
              <Select defaultValue="africa">
                <SelectTrigger className="w-[300px]">
                  <SelectValue placeholder="Choisir un fuseau" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="africa">Africa/Douala (GMT+1)</SelectItem>
                  <SelectItem value="paris">Europe/Paris (GMT+1)</SelectItem>
                  <SelectItem value="utc">UTC</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      )}
    </motion.div>
  )
}