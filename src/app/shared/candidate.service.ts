import { Injectable } from '@angular/core';
import { Candidate, MOCK_CANDIDATES } from './candidate';
import { defer, delay, of, Observable, throwError, timer, switchMap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CandidateService {
  private candidates: Candidate[] = [...MOCK_CANDIDATES];

  getAll(): Observable<Candidate[]> {
    return defer(() => {
      if (Math.random() > 0.25) {
        return of([...this.candidates]).pipe(delay(800));
      } else {
        return timer(800).pipe(
          switchMap(() =>
            throwError(() => new Error("Couldn't load the list of candidates. Try again !")),
          ),
        );
      }
    });
  }

  remove(id: number): Observable<Candidate[]> {
    return defer(() => {
      this.candidates = this.candidates.filter((item) => item.id !== id);
      return of([...this.candidates]).pipe(delay(800));
    });
  }

  add(candidate: Omit<Candidate, 'id'>): Observable<Candidate> {
    return defer(() => {
      const ids = this.candidates.map((c) => c.id);
      const maxId = Math.max(0, ...ids);
      const newCandidate = { ...candidate, id: maxId + 1 };
      this.candidates = [...this.candidates, newCandidate];
      return of(newCandidate).pipe(delay(800));
    });
  }
}
