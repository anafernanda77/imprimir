const { createApp } = Vue;
 
createApp({
  data() {
    return {
      busqueda: '',
      nivelMinimo: 1,
      orden: 'desc',
      seleccionados: [],
      criminales: [
        { id: 1, nombre: 'Zarnok', planeta: 'Marte', nivel: 9 },
        { id: 2, nombre: 'Xelara', planeta: 'Venus', nivel: 7 },
        { id: 3, nombre: 'Krynn', planeta: 'Saturno', nivel: 10 },
        { id: 4, nombre: 'Vorx', planeta: 'Júpiter', nivel: 8 }
      ]
    };
  },
 
  computed: {
    criminalesFiltrados() {
      return this.criminales
        .filter(c =>
          c.nombre.toLowerCase().includes(this.busqueda.toLowerCase()) ||
          c.planeta.toLowerCase().includes(this.busqueda.toLowerCase())
        )
        .filter(c => c.nivel >= this.nivelMinimo)
        .sort((a, b) =>
          this.orden === 'desc' ? b.nivel - a.nivel : a.nivel - b.nivel
        );
    }
  },
 
  methods: {
    imprimir() {
      localStorage.setItem(
        'criminalesSeleccionados',
        JSON.stringify(this.seleccionados)
      );
 
      window.open('imprimir.html', '_blank');
    }
  }
}).mount('#app');