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

const quoteFormSchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  email: z.string().email("Adresse email invalide"),
  phone: z.string().min(8, "Numéro de téléphone invalide"),
  customerType: z.enum(["particulier", "entreprise", "industrie"], {
    required_error: "Veuillez sélectionner un type de client",
  }),
  message: z.string().optional(),
});

type QuoteFormData = z.infer<typeof quoteFormSchema>;

export default function QuoteForm() {
  const { toast } = useToast();
  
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

  const customerTypeLabels: Record<string, string> = {
    particulier: "Particulier",
    entreprise: "Entreprise",
    industrie: "Industrie",
  };

  const onSubmit = (data: QuoteFormData) => {
    const customerLabel = customerTypeLabels[data.customerType] || data.customerType;
    const subject = encodeURIComponent(`Demande de devis - ${customerLabel} - ${data.name}`);
    const body = encodeURIComponent(
      `Demande de devis Purefy\n` +
      `========================\n\n` +
      `Nom: ${data.name}\n` +
      `Email: ${data.email}\n` +
      `Téléphone: ${data.phone}\n` +
      `Type de client: ${customerLabel}\n\n` +
      `Message:\n${data.message || "Aucun message additionnel"}`
    );
    
    window.location.href = `mailto:contact@purefy.eu?subject=${subject}&body=${body}`;
    
    toast({
      title: "Client email ouvert",
      description: "Veuillez envoyer le message depuis votre application email.",
    });
    form.reset();
  };

  return (
    <section id="devis" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4" data-testid="text-quote-title">
            Demandez votre devis personnalisé
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-quote-subtitle">
            Remplissez le formulaire ci-dessous et notre équipe vous contactera rapidement 
            pour discuter de vos besoins en traitement de l'eau.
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
                      <FormLabel>Nom complet *</FormLabel>
                      <FormControl>
                        <Input placeholder="Jean Dupont" {...field} data-testid="input-name" />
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
                      <FormLabel>Email *</FormLabel>
                      <FormControl>
                        <Input 
                          type="email" 
                          placeholder="jean.dupont@example.com" 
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
                      <FormLabel>Téléphone *</FormLabel>
                      <FormControl>
                        <Input 
                          type="tel" 
                          placeholder="+352 123 456 789" 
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
                      <FormLabel>Type de client *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-customer-type">
                            <SelectValue placeholder="Sélectionnez votre profil" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="particulier">Particulier</SelectItem>
                          <SelectItem value="entreprise">Entreprise</SelectItem>
                          <SelectItem value="industrie">Industrie</SelectItem>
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
                      <FormLabel>Message (optionnel)</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Décrivez vos besoins ou posez vos questions..."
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
                  Envoyer ma demande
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
                  <h3 className="font-semibold mb-2">Réponse sous 24h</h3>
                  <p className="text-sm text-muted-foreground">
                    Notre équipe traite votre demande rapidement et vous recontacte dans les plus brefs délais.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 mb-6">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Sans engagement</h3>
                  <p className="text-sm text-muted-foreground">
                    Le devis est totalement gratuit et sans obligation d'achat.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Garantie à vie</h3>
                  <p className="text-sm text-muted-foreground">
                    Tous nos adoucisseurs bénéficient d'une garantie à vie avec entretien régulier.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-primary text-primary-foreground" data-testid="card-contact-info">
              <h3 className="font-semibold mb-4">Besoin d'aide ?</h3>
              <p className="text-sm mb-4 opacity-90">
                Notre équipe est disponible pour répondre à toutes vos questions.
              </p>
              <div className="space-y-2 text-sm">
                <a href="tel:+35243915045" className="block hover:opacity-80 transition-opacity">
                  +352 43 91 50 45
                </a>
                <a href="mailto:contact@purefy.eu" className="block hover:opacity-80 transition-opacity">
                  contact@purefy.eu
                </a>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
