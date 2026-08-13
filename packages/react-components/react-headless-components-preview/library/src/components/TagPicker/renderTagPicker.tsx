import * as React from 'react';
import { ActiveDescendantContextProvider } from '@fluentui/react-aria';
import { ListboxProvider } from '@fluentui/react-combobox';
import { TagPickerContextProvider } from '@fluentui/react-tag-picker';
import { assertSlots } from '@fluentui/react-utilities';
import type { JSXElement } from '@fluentui/react-utilities';

import type { TagPickerContextValues, TagPickerSlots, TagPickerState } from './TagPicker.types';

/**
 * Renders the final JSX of TagPicker.
 *
 * The popover is always rendered in DOM order: the headless TagPicker owns no mount node, so
 * consumers decide where the popover lives. Portalling is a presentation concern and is left out
 * on purpose, which also keeps the portal package (and the styling runtime it pulls in) out of the
 * bundle.
 *
 * `appearance`, `size`, `inline` and `mountNode` are intentionally omitted from the render
 * contract: this renderer is always in-flow and styling-agnostic, so it never reads those
 * presentation/portal fields even though they exist on the shared {@link TagPickerState}.
 */
export const renderTagPicker = (
  state: Omit<TagPickerState, 'appearance' | 'size' | 'inline' | 'mountNode'>,
  contextValues: TagPickerContextValues,
): JSXElement => {
  assertSlots<TagPickerSlots>(state);

  return (
    <TagPickerContextProvider value={contextValues.picker}>
      <ActiveDescendantContextProvider value={contextValues.activeDescendant}>
        <ListboxProvider value={contextValues.listbox}>
          {state.trigger}
          {state.popover}
        </ListboxProvider>
      </ActiveDescendantContextProvider>
    </TagPickerContextProvider>
  );
};
