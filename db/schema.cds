using { cuid } from '@sap/cds/common';

namespace email;  // 👈 use a short namespace (not service name)

entity Templates {
  key ID : UUID;
  templateName : String;
  subject : String;
  body : String;
}
