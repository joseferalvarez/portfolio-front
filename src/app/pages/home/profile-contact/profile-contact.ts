import { UpperCasePipe } from "@angular/common";
import { Component, computed, inject, signal } from "@angular/core";
import { HlmButtonImports } from "@spartan-ng/helm/button";
import { HlmFieldImports } from "@spartan-ng/helm/field";
import { HlmInputImports } from "@spartan-ng/helm/input";
import { email, form, FormField, maxLength, minLength, required, FormRoot } from '@angular/forms/signals';
import { Contact } from "@models/contact";
import { ContactService } from "@services/contact";
import { toast } from "@spartan-ng/brain/sonner";
import { LangService } from "@services/lang";

@Component({
  selector: "profile-contact",
  templateUrl: "./profile-contact.html",
  imports: [HlmFieldImports, HlmInputImports, UpperCasePipe, HlmButtonImports, FormField, FormRoot]
})
export class ProfileContact {
  private readonly _contactService = inject(ContactService);
  private readonly _lang = inject(LangService);
  protected readonly title = computed(() => this._lang.translations()?.profile?.contact_section?.title.split(' '));
  protected readonly translations = computed(() => this._lang.translations()?.profile?.contact_section);
  protected readonly contact = computed(() => this._lang.translations()?.toast?.contact);
  protected contactModel = signal<Contact>({
    name: "",
    email: "",
    phone: "",
    company: "",
    linkedin: "",
    message: ""
  })

  protected contactForm = form(this.contactModel, (schemaPath) => {
    required(schemaPath.name, { message: 'Name is required' });
    minLength(schemaPath.name, 3, { message: 'Name must be at least 3 characters' });
    maxLength(schemaPath.name, 50, { message: 'Name must be at most 50 characters' });
    required(schemaPath.email, { message: 'Email is required' });
    email(schemaPath.email, { message: 'Invalid email' });
    required(schemaPath.message, { message: 'Message is required' });
    minLength(schemaPath.message, 10, { message: 'Message must be at least 10 characters' });
    maxLength(schemaPath.message, 2000, { message: 'Message must be at most 2000 characters' });
  },
    {
      submission: {
        action: async (field) => {
          await this._contactService.sendContact({
            name: field().value().name,
            email: field().value().email,
            ...(field().value().phone && { phone: field().value().phone }),
            ...(field().value().company && { company: field().value().company }),
            ...(field().value().linkedin && { linkedin: field().value().linkedin }),
            message: field().value().message
          });

          toast.success(this.contact()?.success);
          field().reset();
        }
      }
    });
}