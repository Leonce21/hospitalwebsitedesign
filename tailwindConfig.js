tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
                    },
                    colors: {
                        blue: {
                            600: '#2563eb', // keep your palette if you want - use same as dev
                        }
                    }
                },
                container: {
                    center: true,
                    padding: '1.25rem',
                    screens: {
                        sm: '640px',
                        md: '768px',
                        lg: '1024px',
                        xl: '1200px',
                    }
                }
            }
        }