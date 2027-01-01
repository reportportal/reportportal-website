import React, { FC, useEffect, useRef, useState } from 'react';
import classNames from 'classnames';
import { createBemBlockBuilder } from '@app/utils';
import { Link } from '@app/components/Link';

import {
  AI_PROMPT,
  CHAT_ASSISTANTS,
  CODING_AGENTS,
  ChatAssistant,
  PRICING_MD_URL,
} from './constants';

import './AskAiSection.scss';

const getBlocksWith = createBemBlockBuilder(['pricing-ask-ai']);

const STATUS_TIMEOUT_MS = 4000;

const copyText = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);

    return true;
  } catch {
    return false;
  }
};

/** "Ask your AI agent which plan fits": chat assistants on the left, coding agents on the right. */
export const AskAiSection: FC = () => {
  const [agentId, setAgentId] = useState(CODING_AGENTS[0].id);
  const [status, setStatus] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const agent = CODING_AGENTS.find(({ id }) => id === agentId) ?? CODING_AGENTS[0];

  useEffect(() => () => clearTimeout(timer.current), []);

  const showStatus = (text: string) => {
    clearTimeout(timer.current);
    setStatus(text);
    timer.current = setTimeout(() => setStatus(''), STATUS_TIMEOUT_MS);
  };

  const copyAndOpen = async ({ name, url }: ChatAssistant) => {
    // Start the copy while this page still has focus, then open the tab in the same click
    // so the popup is not blocked.
    const copying = copyText(AI_PROMPT);

    window.open(url, '_blank', 'noopener');
    const copied = await copying;

    showStatus(
      copied
        ? `Prompt copied. Paste it into ${name} and press Enter.`
        : 'Could not copy. Use "Copy prompt" below.',
    );
  };

  const copyPrompt = async () => {
    showStatus((await copyText(AI_PROMPT)) ? 'Prompt copied.' : 'Could not copy the prompt.');
  };

  const copyCommands = async () => {
    showStatus((await copyText(agent.commands.join('\n'))) ? 'Command copied.' : 'Could not copy.');
  };

  return (
    <section className={getBlocksWith()} aria-labelledby="pricing-ask-ai-title">
      <div className={getBlocksWith('__header')}>
        <h2 id="pricing-ask-ai-title" className={getBlocksWith('__title')}>
          Ask your AI agent which plan fits
        </h2>
        <p className={getBlocksWith('__note')}>
          AI can make mistakes. Estimates use list prices; sales confirms the final price. Not
          affiliated with these AI providers.
        </p>
      </div>
      <div className={getBlocksWith('__columns')}>
        <div className={getBlocksWith('__card')}>
          <h3 className={getBlocksWith('__card-title')}>In your chat assistant</h3>
          <ul className={getBlocksWith('__assistants')}>
            {CHAT_ASSISTANTS.map(assistant => {
              const content = (
                <>
                  <img
                    className={getBlocksWith('__logo')}
                    src={assistant.logo}
                    alt=""
                    width="24"
                    height="24"
                    loading="lazy"
                  />
                  {assistant.name}
                </>
              );
              const dataGtm = `pricing_ai_open_${assistant.id}`;

              return (
                <li key={assistant.id}>
                  {assistant.action === 'open' ? (
                    <Link
                      to={assistant.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={getBlocksWith('__assistant')}
                      data-gtm={dataGtm}
                    >
                      {content}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      className={getBlocksWith('__assistant')}
                      data-gtm={dataGtm}
                      onClick={() => copyAndOpen(assistant)}
                    >
                      {content}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
          <div className={getBlocksWith('__links')}>
            <button
              type="button"
              className={getBlocksWith('__text-button')}
              data-gtm="pricing_ai_copy_prompt"
              onClick={copyPrompt}
            >
              Copy prompt
            </button>
            <Link
              to={PRICING_MD_URL}
              className={getBlocksWith('__text-button')}
              data-gtm="pricing_ai_view_md"
            >
              Price list for AI (Markdown)
            </Link>
          </div>
        </div>
        <div className={classNames(getBlocksWith('__card'), getBlocksWith('__card--dark'))}>
          <h3 className={getBlocksWith('__card-title')}>In your coding agent</h3>
          <div className={getBlocksWith('__tabs')} role="tablist" aria-label="Coding agent">
            {CODING_AGENTS.map(({ id, name, logo }) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={id === agentId}
                className={classNames(getBlocksWith('__tab'), {
                  [getBlocksWith('__tab--active')]: id === agentId,
                })}
                data-gtm={`pricing_ai_install_${id}`}
                onClick={() => setAgentId(id)}
              >
                <img
                  className={getBlocksWith('__logo')}
                  src={logo}
                  alt=""
                  width="20"
                  height="20"
                  loading="lazy"
                />
                {name}
              </button>
            ))}
          </div>
          <div className={getBlocksWith('__command')} role="tabpanel">
            <pre className={getBlocksWith('__code')}>
              <code>{agent.commands.join('\n')}</code>
            </pre>
            <button
              type="button"
              className={getBlocksWith('__copy')}
              data-gtm="pricing_ai_copy_command"
              onClick={copyCommands}
            >
              Copy
            </button>
          </div>
          <p className={getBlocksWith('__hint')}>Then ask: “Which ReportPortal plan fits us?”</p>
        </div>
      </div>
      <p className={getBlocksWith('__status')} role="status" aria-live="polite">
        {status}
      </p>
    </section>
  );
};
