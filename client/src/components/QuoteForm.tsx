import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CheckCircle2, Clock, Shield } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useTranslation, type Language } from "@/lib/i18n";

const content: Record<Language, {
  title: string;
  subtitle: string;
  nameLabel: string;
  namePlaceholder: string;
  nameError: string;
  emailLabel: string;
  emailPlaceholder: string;
  emailError: string;
  phoneLabel: string;
  phonePlaceholder: string;
  phoneError: string;
  customerTypeLabel: string;
  customerTypePlaceholder: string;
  customerTypeError: string;
  customerTypes: { particulier: string; entreprise: string; industrie: string };
  messageLabel: string;
  messagePlaceholder: string;
  submitButton: string;
  toastTitle: string;
  toastDescription: string;
  responseTitle: string;
  responseDescription: string;
  noCommitmentTitle: string;
  noCommitmentDescription: string;
  guaranteeTitle: string;
  guaranteeDescription: string;
  helpTitle: string;
  helpDescription: string;
  emailBody: { title: string; noMessage: string };
}> = {
  fr: {
    title: "Demandez votre devis personnalisé",
    subtitle: "Remplissez le formulaire ci-dessous et notre équipe vous contactera rapidement pour discuter de vos besoins en traitement de l'eau.",
    nameLabel: "Nom complet",
    namePlaceholder: "Jean Dupont",
    nameError: "Le nom doit contenir au moins 2 caractères",
    emailLabel: "Email",
    emailPlaceholder: "jean.dupont@example.com",
    emailError: "Adresse email invalide",
    phoneLabel: "Téléphone",
    phonePlaceholder: "+352 123 456 789",
    phoneError: "Numéro de téléphone invalide",
    customerTypeLabel: "Type de client",
    customerTypePlaceholder: "Sélectionnez votre profil",
    customerTypeError: "Veuillez sélectionner un type de client",
    customerTypes: {
      particulier: "Particulier",
      entreprise: "Entreprise",
      industrie: "Industrie",
    },
    messageLabel: "Message (optionnel)",
    messagePlaceholder: "Décrivez vos besoins ou posez vos questions...",
    submitButton: "Envoyer ma demande",
    toastTitle: "Client email ouvert",
    toastDescription: "Veuillez envoyer le message depuis votre application email.",
    responseTitle: "Réponse sous 24h",
    responseDescription: "Notre équipe traite votre demande rapidement et vous recontacte dans les plus brefs délais.",
    noCommitmentTitle: "Sans engagement",
    noCommitmentDescription: "Le devis est totalement gratuit et sans obligation d'achat.",
    guaranteeTitle: "Garantie à vie",
    guaranteeDescription: "Tous nos adoucisseurs bénéficient d'une garantie à vie avec entretien régulier.",
    helpTitle: "Besoin d'aide ?",
    helpDescription: "Notre équipe est disponible pour répondre à toutes vos questions.",
    emailBody: {
      title: "Demande de devis Purefy",
      noMessage: "Aucun message additionnel",
    },
  },
  pt: {
    title: "Peça o seu orçamento personalizado",
    subtitle: "Preencha o formulário abaixo e a nossa equipa entrará em contacto rapidamente para discutir as suas necessidades de tratamento de água.",
    nameLabel: "Nome completo",
    namePlaceholder: "João Silva",
    nameError: "O nome deve ter pelo menos 2 caracteres",
    emailLabel: "Email",
    emailPlaceholder: "joao.silva@example.com",
    emailError: "Endereço de email inválido",
    phoneLabel: "Telefone",
    phonePlaceholder: "+352 123 456 789",
    phoneError: "Número de telefone inválido",
    customerTypeLabel: "Tipo de cliente",
    customerTypePlaceholder: "Selecione o seu perfil",
    customerTypeError: "Por favor selecione um tipo de cliente",
    customerTypes: {
      particulier: "Particular",
      entreprise: "Empresa",
      industrie: "Indústria",
    },
    messageLabel: "Mensagem (opcional)",
    messagePlaceholder: "Descreva as suas necessidades ou faça as suas perguntas...",
    submitButton: "Enviar o meu pedido",
    toastTitle: "Cliente de email aberto",
    toastDescription: "Por favor envie a mensagem através da sua aplicação de email.",
    responseTitle: "Resposta em 24h",
    responseDescription: "A nossa equipa trata o seu pedido rapidamente e entra em contacto o mais brevemente possível.",
    noCommitmentTitle: "Sem compromisso",
    noCommitmentDescription: "O orçamento é totalmente gratuito e sem obrigação de compra.",
    guaranteeTitle: "Garantia vitalícia",
    guaranteeDescription: "Todos os nossos amaciadores beneficiam de uma garantia vitalícia com manutenção regular.",
    helpTitle: "Precisa de ajuda?",
    helpDescription: "A nossa equipa está disponível para responder a todas as suas perguntas.",
    emailBody: {
      title: "Pedido de orçamento Purefy",
      noMessage: "Sem mensagem adicional",
    },
  },
  lb: {
    title: "Frot Äre personaliséierten Devis un",
    subtitle: "Fëllt de Formulaire hei ënnendrënner aus an eis Equipe kontaktéiert Iech séier fir iwwer Är Waasserbehandlungsbesoinen ze schwätzen.",
    nameLabel: "Komplette Numm",
    namePlaceholder: "Jean Muller",
    nameError: "Den Numm muss mindestens 2 Zeeche hunn",
    emailLabel: "Email",
    emailPlaceholder: "jean.muller@example.lu",
    emailError: "Ongülteg Email Adress",
    phoneLabel: "Telefon",
    phonePlaceholder: "+352 123 456 789",
    phoneError: "Ongülteg Telefonsnummer",
    customerTypeLabel: "Clientstyp",
    customerTypePlaceholder: "Wielt Äre Profil",
    customerTypeError: "Wielt w.e.g. e Clientstyp",
    customerTypes: {
      particulier: "Privatpersoun",
      entreprise: "Betrib",
      industrie: "Industrie",
    },
    messageLabel: "Message (optional)",
    messagePlaceholder: "Beschreift Är Besoinen oder stellt Är Froen...",
    submitButton: "Meng Ufro schécken",
    toastTitle: "Email Client opgemaach",
    toastDescription: "Schéckt w.e.g. de Message vun Ärer Email Applikatioun.",
    responseTitle: "Äntwert bannent 24 Stonnen",
    responseDescription: "Eis Equipe behandelt Är Ufro séier a kontaktéiert Iech sou séier wéi méiglech.",
    noCommitmentTitle: "Ouni Verpflichtung",
    noCommitmentDescription: "Den Devis ass komplett gratis an ouni Kaafverpflichtung.",
    guaranteeTitle: "Lieewenslang Garantie",
    guaranteeDescription: "All eis Enthäerter profitéiere vun enger lieewenslanger Garantie mat regelméisseger Ënnerhalt.",
    helpTitle: "Braucht Dir Hëllef?",
    helpDescription: "Eis Equipe ass disponibel fir all Är Froen ze beäntwerten.",
    emailBody: {
      title: "Purefy Devis Ufro",
      noMessage: "Keen zousätzleche Message",
    },
  },
};

export default function QuoteForm() {
  const { toast } = useToast();
  const { language } = useTranslation();
  const c = content[language];
  
  const quoteFormSchema = z.object({
    name: z.string().min(2, c.nameError),
    email: z.string().email(c.emailError),
    phone: z.string().min(8, c.phoneError),
    customerType: z.enum(["particulier", "entreprise", "industrie"], {
      required_error: c.customerTypeError,
    }),
    message: z.string().optional(),
  });

  type QuoteFormData = z.infer<typeof quoteFormSchema>;
  
  const form = useForm<QuoteFormData>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      customerType: undefined,
      message: "",
    },
  });

  const onSubmit = (data: QuoteFormData) => {
    const customerLabel = c.customerTypes[data.customerType] || data.customerType;
    const subject = encodeURIComponent(`${c.emailBody.title} - ${customerLabel} - ${data.name}`);
    const body = encodeURIComponent(
      `${c.emailBody.title}\n` +
      `========================\n\n` +
      `${c.nameLabel}: ${data.name}\n` +
      `Email: ${data.email}\n` +
      `${c.phoneLabel}: ${data.phone}\n` +
      `${c.customerTypeLabel}: ${customerLabel}\n\n` +
      `${c.messageLabel}:\n${data.message || c.emailBody.noMessage}`
    );
    
    window.location.href = `mailto:contact@purefy.lu?subject=${subject}&body=${body}`;
    
    toast({
      title: c.toastTitle,
      description: c.toastDescription,
    });
    form.reset();
  };

  return (
    <section id="devis" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4" data-testid="text-quote-title">
            {c.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-quote-subtitle">
            {c.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-8">
          <Card className="md:col-span-3 p-8" data-testid="card-quote-form">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{c.nameLabel} *</FormLabel>
                      <FormControl>
                        <Input placeholder={c.namePlaceholder} {...field} data-testid="input-name" />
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
                          data-testid="input-email"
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
                          data-testid="input-phone"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="customerType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{c.customerTypeLabel} *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-customer-type">
                            <SelectValue placeholder={c.customerTypePlaceholder} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="particulier">{c.customerTypes.particulier}</SelectItem>
                          <SelectItem value="entreprise">{c.customerTypes.entreprise}</SelectItem>
                          <SelectItem value="industrie">{c.customerTypes.industrie}</SelectItem>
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
                      <FormLabel>{c.messageLabel}</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder={c.messagePlaceholder}
                          className="min-h-[120px]"
                          {...field}
                          data-testid="textarea-message"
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
                  data-testid="button-submit-quote"
                >
                  {c.submitButton}
                </Button>
              </form>
            </Form>
          </Card>

          <div className="md:col-span-2 space-y-6">
            <Card className="p-6" data-testid="card-quote-benefits">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">{c.responseTitle}</h3>
                  <p className="text-sm text-muted-foreground">
                    {c.responseDescription}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 mb-6">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">{c.noCommitmentTitle}</h3>
                  <p className="text-sm text-muted-foreground">
                    {c.noCommitmentDescription}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">{c.guaranteeTitle}</h3>
                  <p className="text-sm text-muted-foreground">
                    {c.guaranteeDescription}
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-primary text-primary-foreground" data-testid="card-contact-info">
              <h3 className="font-semibold mb-4">{c.helpTitle}</h3>
              <p className="text-sm mb-4 opacity-90">
                {c.helpDescription}
              </p>
              <div className="space-y-2 text-sm">
                <a href="tel:+35243915045" className="block hover:opacity-80 transition-opacity">
                  +352 43 91 50 45
                </a>
                <a href="mailto:contact@purefy.lu" className="block hover:opacity-80 transition-opacity">
                  contact@purefy.lu
                </a>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
