// Enlaces internos que respetan la carpeta donde se publica el sitio
const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const ruta = (p = '') => base + p;
export const leccion = id => ruta(`lecciones/${id}/`);
export const laboratorio = mision => ruta('laboratorio/' + (mision ? `?mision=${mision}` : ''));
