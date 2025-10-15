import { createActionGroup, emptyProps, props } from '@ngrx/store';

export const AssociateActions = createActionGroup({
  source: 'Associate',
  events: {
    'Associate Associates': emptyProps(),
    'Associate Associates Success': props<{ data: unknown }>(),
    'Associate Associates Failure': props<{ error: unknown }>(),
  }
});

export function loadAssociatesSuccess(loadAssociatesSuccess: any, arg1: (state: AssociateState, { associates }: any) => { associates: any; }): import("@ngrx/store").ReducerTypes<import("../reducers/associate.reducer").AssociateState, readonly import("@ngrx/store").ActionCreator[]> {
  throw new Error('Function not implemented.');
}
