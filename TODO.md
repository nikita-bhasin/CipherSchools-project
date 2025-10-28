# TODO: Add Run Code Functionality to CipherStudio

## Information Gathered
- **Current Setup**: The app uses Sandpack for live preview of React code in the Preview component. It auto-runs changes.
- **User Request**: Add an option to run specific code manually, likely meaning a "Run Code" button to execute the code on demand instead of live updates.
- **Technical Details**:
  - Sandpack supports `autorun: false` to disable auto-execution.
  - To trigger manual run, use `SandpackProvider` and `useSandpack` hook to access `runSandpack` method.
  - Need to wrap the app with `SandpackProvider` and modify Preview to use the hook.
  - Add a "Run Code" button in the header that calls `runSandpack` when clicked.
- **Files Involved**:
  - `frontend/src/app/page.tsx`: Main component, needs SandpackProvider wrapper and run button in header.
  - `frontend/src/components/Preview.tsx`: Modify to use `useSandpack` and set `autorun: false`.

## Plan
- [x] Wrap the main app in `page.tsx` with `SandpackProvider`.
- [x] Add a "Run Code" button in the header of `page.tsx` that triggers `runSandpack`.
- [x] Update `Preview.tsx` to use `useSandpack` hook and set `autorun: false` in Sandpack options.
- [x] Ensure the run button is styled consistently with the existing UI.

## Dependent Files to be Edited
- `frontend/src/app/page.tsx`
- `frontend/src/components/Preview.tsx`

## Followup Steps
- Test the run functionality by editing code and clicking the button.
- Verify that code only runs on button click, not live.
- Check for any errors in console after running.
- Ensure the button is accessible and responsive.
