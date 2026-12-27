{ pkgs ? import <nixpkgs> {} }:
  pkgs.mkShell {
    # nativeBuildInputs is usually what you want -- tools you need to run
    nativeBuildInputs = with pkgs.buildPackages; [
        python312Packages.mlx
    ];
    shellHook = ''
        # Aliases
        alias c="clear"
        alias ll="ls -lAh"
        alias cl="clear && ls -lAh"
        alias ..="cd ../"
    '';
}
