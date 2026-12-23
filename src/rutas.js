// Enlaces internos que respetan la carpeta donde se publica el sitio
const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const ruta = (p = '') => base + p;
export const leccion = id => ruta(`lecciones/${id}/`);
export const cultivo = id => ruta(`cultivos/${id}/`);
export const calculadora = receta => ruta('calculadora/' + (receta ? `?cultivo=${receta}` : ''));
export const laboratorio = mision => ruta('laboratorio/' + (mision ? `?mision=${mision}` : ''));
