import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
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

export default function Contact() {
  const { toast } = useToast();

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
      title: "Client email ouvert",
      description: "Veuillez envoyer le message depuis votre application email.",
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
                Contactez-nous
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Notre équipe est à votre disposition pour répondre à toutes vos questions
              </p>
            </div>
          </div>
        </Reveal>

        <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <Reveal variants={fadeInUp}>
                  <h2 className="text-2xl font-bold mb-6">Nos coordonnées</h2>
                </Reveal>
                
                <div className="space-y-6">
                  <Reveal delay={0.1} variants={fadeInUp}>
                    <Card className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Mail className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-1">Email</h3>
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
                          <h3 className="font-semibold mb-1">Téléphone</h3>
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
                          <h3 className="font-semibold mb-1">Adresse</h3>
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
                          <h3 className="font-semibold mb-1">Informations légales</h3>
                          <p className="text-muted-foreground">
                            Numéro de TVA : LU29266634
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
                    <h2 className="text-2xl font-bold mb-6">Envoyez-nous un message</h2>
                  
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Nom complet *</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Votre nom" 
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
                            <FormLabel>Email *</FormLabel>
                            <FormControl>
                              <Input 
                                type="email" 
                                placeholder="votre@email.com" 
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
                            <FormLabel>Téléphone *</FormLabel>
                            <FormControl>
                              <Input 
                                type="tel" 
                                placeholder="+352 XX XX XX XX" 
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
                            <FormLabel>Objet *</FormLabel>
                            <Select 
                              onValueChange={field.onChange} 
                              defaultValue={field.value}
                            >
                              <FormControl>
                                <SelectTrigger data-testid="select-contact-subject">
                                  <SelectValue placeholder="Sélectionnez un objet" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="DEVIS GRATUIT" data-testid="option-devis">
                                  DEVIS GRATUIT
                                </SelectItem>
                                <SelectItem value="Autre demande" data-testid="option-autre">
                                  Autre demande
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
                            <FormLabel>Message *</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Décrivez votre demande..." 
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
                        Envoyer le message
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
