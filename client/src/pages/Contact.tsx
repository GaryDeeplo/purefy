import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Mail, Phone, MapPin, Building } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertContactMessageSchema, type InsertContactMessage } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import Reveal from "@/components/Reveal";
import { fadeInUp } from "@/lib/animations";
import { useTranslation, type Language } from "@/lib/i18n";

const pageContent: Record<Language, {
  title: string;
  subtitle: string;
  coordinates: string;
  email: string;
  phone: string;
  address: string;
  legalInfo: string;
  vatNumber: string;
  formTitle: string;
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  subjectLabel: string;
  subjectPlaceholder: string;
  subjectQuote: string;
  subjectOther: string;
  messageLabel: string;
  messagePlaceholder: string;
  submitButton: string;
  toastTitle: string;
  toastDescription: string;
}> = {
  fr: {
    title: "Contactez-nous",
    subtitle: "Notre équipe est à votre disposition pour répondre à toutes vos questions",
    coordinates: "Nos coordonnées",
    email: "Email",
    phone: "Téléphone",
    address: "Adresse",
    legalInfo: "Informations légales",
    vatNumber: "Numéro de TVA",
    formTitle: "Envoyez-nous un message",
    nameLabel: "Nom complet",
    namePlaceholder: "Votre nom",
    emailLabel: "Email",
    emailPlaceholder: "votre@email.com",
    phoneLabel: "Téléphone",
    phonePlaceholder: "+352 XX XX XX XX",
    subjectLabel: "Objet",
    subjectPlaceholder: "Sélectionnez un objet",
    subjectQuote: "DEVIS GRATUIT",
    subjectOther: "Autre demande",
    messageLabel: "Message",
    messagePlaceholder: "Décrivez votre demande...",
    submitButton: "Envoyer le message",
    toastTitle: "Client email ouvert",
    toastDescription: "Veuillez envoyer le message depuis votre application email.",
  },
  pt: {
    title: "Contacte-nos",
    subtitle: "A nossa equipa está à sua disposição para responder a todas as suas questões",
    coordinates: "Os nossos contactos",
    email: "Email",
    phone: "Telefone",
    address: "Morada",
    legalInfo: "Informações legais",
    vatNumber: "Número de IVA",
    formTitle: "Envie-nos uma mensagem",
    nameLabel: "Nome completo",
    namePlaceholder: "O seu nome",
    emailLabel: "Email",
    emailPlaceholder: "seu@email.com",
    phoneLabel: "Telefone",
    phonePlaceholder: "+352 XX XX XX XX",
    subjectLabel: "Assunto",
    subjectPlaceholder: "Selecione um assunto",
    subjectQuote: "ORÇAMENTO GRATUITO",
    subjectOther: "Outro pedido",
    messageLabel: "Mensagem",
    messagePlaceholder: "Descreva o seu pedido...",
    submitButton: "Enviar mensagem",
    toastTitle: "Cliente de email aberto",
    toastDescription: "Por favor envie a mensagem através da sua aplicação de email.",
  },
  lb: {
    title: "Kontaktéiert eis",
    subtitle: "Eis Equipe steet Iech zur Verfügung fir all Är Froen ze beäntwerten",
    coordinates: "Eis Kontaktdaten",
    email: "Email",
    phone: "Telefon",
    address: "Adress",
    legalInfo: "Legal Informatiounen",
    vatNumber: "TVA Nummer",
    formTitle: "Schéckt eis e Message",
    nameLabel: "Komplette Numm",
    namePlaceholder: "Ären Numm",
    emailLabel: "Email",
    emailPlaceholder: "Är@email.lu",
    phoneLabel: "Telefon",
    phonePlaceholder: "+352 XX XX XX XX",
    subjectLabel: "Sujet",
    subjectPlaceholder: "Wielt e Sujet",
    subjectQuote: "GRATIS DEVIS",
    subjectOther: "Aner Ufro",
    messageLabel: "Message",
    messagePlaceholder: "Beschreift Är Ufro...",
    submitButton: "Message schécken",
    toastTitle: "Email Client opgemaach",
    toastDescription: "Schéckt w.e.g. de Message vun Ärer Email Applikatioun.",
  },
};

export default function Contact() {
  const { toast } = useToast();
  const { language } = useTranslation();
  const c = pageContent[language];

  const form = useForm<InsertContactMessage>({
    resolver: zodResolver(insertContactMessageSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = (data: InsertContactMessage) => {
    const subject = encodeURIComponent(`[${data.subject}] Message de ${data.name}`);
    const body = encodeURIComponent(
      `Nom: ${data.name}\n` +
      `Email: ${data.email}\n` +
      `Téléphone: ${data.phone}\n` +
      `Objet: ${data.subject}\n\n` +
      `Message:\n${data.message}`
    );
    
    window.location.href = `mailto:contact@purefy.lu?subject=${subject}&body=${body}`;
    
    toast({
      title: c.toastTitle,
      description: c.toastDescription,
    });
    form.reset();
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <Reveal>
          <div className="bg-primary/5 py-16 md:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-contact-title">
                {c.title}
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                {c.subtitle}
              </p>
            </div>
          </div>
        </Reveal>

        <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <Reveal variants={fadeInUp}>
                  <h2 className="text-2xl font-bold mb-6">{c.coordinates}</h2>
                </Reveal>
                
                <div className="space-y-6">
                  <Reveal delay={0.1} variants={fadeInUp}>
                    <Card className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Mail className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-1">{c.email}</h3>
                          <a 
                            href="mailto:contact@purefy.lu" 
                            className="text-muted-foreground hover:text-primary transition-colors"
                            data-testid="link-contact-email"
                          >
                            contact@purefy.lu
                          </a>
                        </div>
                      </div>
                    </Card>
                  </Reveal>

                  <Reveal delay={0.2} variants={fadeInUp}>
                    <Card className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Phone className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-1">{c.phone}</h3>
                          <a 
                            href="tel:+352202103 36" 
                            className="text-muted-foreground hover:text-primary transition-colors"
                            data-testid="link-contact-phone"
                          >
                            +352 20 21 03 36
                          </a>
                        </div>
                      </div>
                    </Card>
                  </Reveal>

                  <Reveal delay={0.3} variants={fadeInUp}>
                    <Card className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <MapPin className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-1">{c.address}</h3>
                          <p className="text-muted-foreground">
                            16 Duarrefstrooss<br />
                            9990 Wäisswampech<br />
                            Luxembourg
                          </p>
                        </div>
                      </div>
                    </Card>
                  </Reveal>

                  <Reveal delay={0.4} variants={fadeInUp}>
                    <Card className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Building className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-1">{c.legalInfo}</h3>
                          <p className="text-muted-foreground">
                            {c.vatNumber} : LU29266634
                          </p>
                        </div>
                      </div>
                    </Card>
                  </Reveal>
                </div>
              </div>

              <div>
                <Reveal delay={0.1} variants={fadeInUp}>
                  <Card className="p-8">
                    <h2 className="text-2xl font-bold mb-6">{c.formTitle}</h2>
                  
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{c.nameLabel} *</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder={c.namePlaceholder}
                                {...field} 
                                data-testid="input-contact-name"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{c.emailLabel} *</FormLabel>
                            <FormControl>
                              <Input 
                                type="email" 
                                placeholder={c.emailPlaceholder}
                                {...field}
                                data-testid="input-contact-email"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{c.phoneLabel} *</FormLabel>
                            <FormControl>
                              <Input 
                                type="tel" 
                                placeholder={c.phonePlaceholder}
                                {...field}
                                data-testid="input-contact-phone"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="subject"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{c.subjectLabel} *</FormLabel>
                            <Select 
                              onValueChange={field.onChange} 
                              defaultValue={field.value}
                            >
                              <FormControl>
                                <SelectTrigger data-testid="select-contact-subject">
                                  <SelectValue placeholder={c.subjectPlaceholder} />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value={c.subjectQuote} data-testid="option-devis">
                                  {c.subjectQuote}
                                </SelectItem>
                                <SelectItem value={c.subjectOther} data-testid="option-autre">
                                  {c.subjectOther}
                                </SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{c.messageLabel} *</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder={c.messagePlaceholder}
                                className="min-h-[150px]"
                                {...field}
                                data-testid="textarea-contact-message"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button 
                        type="submit" 
                        size="lg" 
                        className="w-full"
                        data-testid="button-contact-submit"
                      >
                        {c.submitButton}
                      </Button>
                    </form>
                  </Form>
                  </Card>
                </Reveal>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
