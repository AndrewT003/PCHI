import reportRoutes from './src/routes/report_routes.js';
import { getAllTemplates } from './src/controllers/report_controller.js';

console.log('Report routes:', reportRoutes);
console.log('getAllTemplates function:', getAllTemplates);
console.log('Type of getAllTemplates:', typeof getAllTemplates);

// Print the stack of routes
console.log('\nReport routes stack:');
reportRoutes.stack.forEach((layer, index) => {
  console.log(`${index}:`, layer.route ? layer.route.path : 'middleware');
});
