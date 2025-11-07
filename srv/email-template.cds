using { email as db } from '../db/schema';

service EmailTemplateService {
  entity Templates as projection on db.Templates;

  action createTemplate(templateName:String, subject:String, body:String) returns String;
  action getAllTemplates() returns String;
}
