'use client';

import { ACCOUNT_SUMMARY_COPY, ROLE_LABELS } from '../config/account-summary-copy';
import { useSession } from '../model/use-session';

const ROW_CLASS = 'flex justify-between gap-6';

export const AccountSummary = () => {
  const { user } = useSession();
  if (!user) return null;

  return (
    <dl className="flex flex-col gap-2 text-body-md">
      <div className={ROW_CLASS}>
        <dt className="text-neutral-300">{ACCOUNT_SUMMARY_COPY.emailLabel}</dt>
        <dd>{user.email ?? ACCOUNT_SUMMARY_COPY.emailFallback}</dd>
      </div>
      <div className={ROW_CLASS}>
        <dt className="text-neutral-300">{ACCOUNT_SUMMARY_COPY.roleLabel}</dt>
        <dd>{ROLE_LABELS[user.role]}</dd>
      </div>
    </dl>
  );
};
