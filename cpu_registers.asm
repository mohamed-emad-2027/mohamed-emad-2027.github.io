; x86-64 Assembly - CPU Registers & Arithmetic (Baccalaureate 2027)
section .text
global _start

_start:
    MOV RAX, 25      ; Load 25 into RAX
    MOV RBX, 17      ; Load 17 into RBX
    ADD RAX, RBX     ; RAX = 42
    IMUL RAX, 2      ; RAX = 84
    MOV RCX, RAX     ; Copy result to RCX
    SYSCALL          ; Exit cleanly
