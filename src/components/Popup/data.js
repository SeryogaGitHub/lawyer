export const popup = {
  title: 'Request a consultation',

  form: {
    fields: {
      name: {
        label: 'Name',
        type: 'text',
        autocomplete: 'name',
        required: true
      },
      email: {
        label: 'Email',
        type: 'email',
        autocomplete: 'email',
        required: true
      },
      message: {
        label: 'Message',
        type: 'textarea',
        rows: 4,
        required: true
      }
    },

    button: {
      title: 'Submit demo request'
    },

    description: 'Demo only. No data is sent.',

    success: 'Demo completed. Your information has not been sent.'
  },

  labels: {
    close: 'Close',
    previewAlt: 'Legal team'
  }
};