import { EOL } from 'node:os';
import { ReportItems, TodoComment } from '../../definitions.js';

export const reporter: ReportItems = (todos: TodoComment[]): string =>
    todos
        .map(({ file, line, tag, ref, text }) =>
            [`${file}:${line}`, tag, ref && `@${ref}`, text].filter(Boolean).join(' ')
        )
        .join(EOL);
