const cds = require('@sap/cds');
const axios = require('axios');

module.exports = cds.service.impl(function () {

  const BASE_URL = "https://buildappsqnovate.preview.eu10.apps.build.cloud.sap/destinations/SAP-Build-Apps-Runtime";
  const { Templates } = this.entities;

  // Custom Action: Create Template
  this.on('createTemplate', async (req) => {
    try {
      const { templateName, subject, body } = req.data;

      // Save locally or call external API (your Build Apps backend)
      const created = await INSERT.into(Templates).entries({ templateName, subject, body });

      return {
        success: true,
        message: 'Template created successfully!',
        data: created[0]
      };

    } catch (err) {
      console.error('Error creating template:', err);
      return {
        success: false,
        message: 'Failed to create template',
        error: err.message
      };
    }
  });

  // Custom Action: Get All Templates
  this.on('getAllTemplates', async () => {
    try {
      const allTemplates = await SELECT.from(Templates);
      return {
        success: true,
        message: 'Templates fetched successfully!',
        count: allTemplates.length,
        data: allTemplates
      };

    } catch (err) {
      console.error('Error fetching templates:', err);
      return {
        success: false,
        message: 'Failed to fetch templates',
        error: err.message
      };
    }
  });

});
