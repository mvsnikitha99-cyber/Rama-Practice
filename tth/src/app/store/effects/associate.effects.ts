import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, concatMap } from 'rxjs/operators';
import { Observable, EMPTY, of } from 'rxjs';
import { AssociateActions } from '../actions/associate.actions';


@Injectable()
export class AssociateEffects {

  associateAssociates$ = createEffect(() => {
    return this.actions$.pipe(

      ofType(AssociateActions.associateAssociates),
      concatMap(() =>
        /** An EMPTY observable only emits completion. Replace with your own observable API request */
        EMPTY.pipe(
          map(data => AssociateActions.associateAssociatesSuccess({ data })),
          catchError(error => of(AssociateActions.associateAssociatesFailure({ error }))))
      )
    );
  });


  constructor(private actions$: Actions) {}
}
