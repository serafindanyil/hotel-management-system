type FileValidation = { accepted: File[]; message?: string };

export const validateFiles = (
  files: readonly File[],
  checkFile: (file: File) => string | undefined,
): FileValidation =>
  files.reduce<FileValidation>(
    (result, file) => {
      const problem = checkFile(file);

      if (problem) return { ...result, message: result.message ?? problem };

      return { ...result, accepted: [...result.accepted, file] };
    },
    { accepted: [] },
  );
