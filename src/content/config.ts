import { z, defineCollection } from 'astro:content';

const coursesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    duration: z.string(), // например, "42 часа"
    format: z.string(), // "Онлайн / Офлайн"
    nextStart: z.string(), // "15 Марта"
    price: z.number(), // Базовая цена для снятия барьера "по запросу"
    installment: z.boolean().default(true), // Доступна ли рассрочка
    image: z.string().optional(), // Ссылка на красивую обложку
    tags: z.array(z.string()), // Теги: БАЗИС, PRO100, Визуализация
  }),
});

export const collections = {
  'courses': coursesCollection,
};