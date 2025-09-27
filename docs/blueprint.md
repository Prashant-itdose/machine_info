# **App Name**: MachineMap Pro

## Core Features:

- Machine Creation and Management: Allows users to create new machine entries with details like Machine Name, Centre, Global Machine ID, and ITD Key. It features a search and list view of all the created machines for easy access and management.
- Machine Parameter Configuration: Enables the addition, editing, and deletion of machine parameters. Supports various input types, including dropdowns and text fields, for Machine_Param, Param Alias, Suffix, Assay No., IsOrderable, Multiple, RoundUpTo, and IsRound configurations.
- Test Mapping: Maps available tests to specific machine parameters. Offers a multiselect interface for adding new tests and an option to remove already mapped tests, ensuring accurate test assignments.
- Parameter Alias Suggestions: Leverages a generative AI tool to suggest parameter aliases based on the selected Machine Parameter. This AI assists in generating meaningful and standardized aliases, streamlining the setup process.

## Style Guidelines:

- Primary color: Deep Blue (#3F51B5) to convey reliability and technical expertise.
- Background color: Light Gray (#F0F0F0), a desaturated hue of the primary color that provides a neutral backdrop to reduce eye strain.
- Accent color: Teal (#009688) to highlight interactive elements and calls to action.
- Body and headline font: 'Inter', a grotesque-style sans-serif for a modern, neutral look. Note: currently only Google Fonts are supported.
- Utilize a left pane for machine listing and a tabbed right pane for machine details, parameters, and test mapping. Follow the suggested WinForm/Web layout.
- Incorporate clear, functional icons to represent different actions (add, edit, delete) and parameter states (IsOrderable, Multiple).
- Use subtle transitions for tab switching and form loading to enhance user experience without being distracting.