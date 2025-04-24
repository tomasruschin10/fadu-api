import { Connection } from 'typeorm';
import { ActionType } from '../models/action-type.entity';
import { ActionTypeEnum } from '../controllers/actionType/ActionType.enum';

export const seedActionTypes = async (connection: Connection) => {
  const actionTypeRepository = connection.getRepository(ActionType);

  const actionTypes = [
    { type: ActionTypeEnum.LOGIN, name: 'Logearse', description: 'Usuario se logea en la plataforma (limitado a uno por dia)', points: 0 },
    { type: ActionTypeEnum.ADD_OPINION, name: 'Agregar una opinión sobre una materia', description: 'Usuario agrega una opinión sobre una materia', points: 10 },
    { type: ActionTypeEnum.UPLOAD_RESOURCE, name: 'Subir un recurso o producto al Mercado FADU', description: 'Usuario sube un recurso o producto al Mercado FADU', points: 40 },
    { type: ActionTypeEnum.CONTACT_MARKETPLACE, name: 'Contactar a alguien en el Mercado FADU', description: 'Usuario contacta a alguien en el Mercado FADU', points: 20 },
    { type: ActionTypeEnum.INTERACT_DISCOUNT, name: 'Interactuar con un descuento disponible', description: 'Usuario interactúa con un descuento disponible', points: 20 },
    { type: ActionTypeEnum.COMPLETE_ACADEMIC_YEAR_1, name: 'Completar 1° año académico', description: 'Usuario completa el primer año académico', points: 50 },
    { type: ActionTypeEnum.COMPLETE_ACADEMIC_YEAR_2, name: 'Completar 2° año académico', description: 'Usuario completa el segundo año académico', points: 60 },
    { type: ActionTypeEnum.COMPLETE_ACADEMIC_YEAR_3, name: 'Completar 3° año académico', description: 'Usuario completa el tercer año académico', points: 70 },
    { type: ActionTypeEnum.COMPLETE_ACADEMIC_YEAR_4, name: 'Completar 4° año académico', description: 'Usuario completa el cuarto año académico', points: 80 },
    { type: ActionTypeEnum.COMPLETE_ACADEMIC_YEAR_5, name: 'Completar 5° año académico', description: 'Usuario completa el quinto año académico', points: 90 },
    { type: ActionTypeEnum.MOST_ACTIVE_USER, name: 'Ser el usuario más activo del mes', description: 'Usuario es el más activo del mes', points: 200 },
    { type: ActionTypeEnum.ACHIEVE_10_OPINIONS, name: 'Lograr 10 opiniones cargadas', description: 'Usuario logra cargar 10 opiniones', points: 100 },
    { type: ActionTypeEnum.INVITE_FRIEND, name: 'Invitar a un amigo que se registre', description: 'Usuario invita a un amigo que se registra', points: 60 },
    { type: ActionTypeEnum.LOGIN_STREAK_5_DAYS, name: 'Entrar 5 días seguidos a la app', description: 'Usuario entra 5 días seguidos a la app', points: 50 },
    { type: ActionTypeEnum.FIRST_OPINION_ON_SUBJECT, name: 'Ser el primero en opinar sobre una materia', description: 'Usuario es el primero en opinar sobre una materia', points: 50 },
    { type: ActionTypeEnum.COMPLETE_PROFILE, name: 'Completar el perfil', description: 'Usuario completa su perfil', points: 40 },
    { type: ActionTypeEnum.PARTICIPATE_FORUM, name: 'Participar en un foro o debate', description: 'Usuario participa en un foro o debate', points: 20 },
    { type: ActionTypeEnum.ADD_SUBJECT_NOTE, name: 'Agregar nota de una materia', description: 'Usuario agrega una nota de una materia', points: 15 },
    { type: ActionTypeEnum.COMMENT_OPINION, name: 'Comentar o responder una opinión', description: 'Usuario comenta o responde una opinión', points: 10 },
    { type: ActionTypeEnum.PROFILE_BONUS, name: 'Bonus de acciones: perfil + opiniones + publicacion mercado', description: 'Usuario completa su perfil, carga opiniones y realiza una publicación en el mercado', points: 100 },
  ];

  for (const actionType of actionTypes) {
    const existingActionType = await actionTypeRepository.findOne({ where: { type: actionType.type } });
    if (!existingActionType) {
      await actionTypeRepository.save(actionTypeRepository.create(actionType));
    }
  }

  console.log('Action types seeded successfully');
};