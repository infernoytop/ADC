const experiments = [
    {
        id: 1,
        aim: `Experiment 1: To simulate and analyze Amplitude Modulation (AM) by generating a message signal, carrier signal, and the resulting modulated waveform.`,
        language: "scilab",
        code: `Aim: To simulate and analyze the Amplitude Modulation (AM) process in the time domain by
generating a message signal and a carrier signal, and then creating the resulting modulated
waveform. Use Following parameters

clc;
clear;
close;
clf;

// Parameters
Ac = 4;    // Carrier amplitude
Am = 2;    // Message amplitude
fc = 25;   // Carrier frequency (Hz)
fm = 5;    // Message frequency (Hz)

// Time vector
t = 0:0.0001:1;   // reduced to 1 sec for better visibility

// Message signal
m_t = Am * cos(2 * %pi * fm * t);

// Carrier signal
c_t = Ac * cos(2 * %pi * fc * t);

// AM Modulated signal
u_t = (1 + m_t/Ac) .* c_t;

// ---------------- PLOTTING ----------------
subplot(3,1,1)
plot(t, m_t);
title("Message Signal m(t)");
xlabel("Time (s)");
ylabel("Amplitude");
xgrid();

subplot(3,1,2)
plot(t, c_t);
title("Carrier Signal c(t)");
xlabel("Time (s)");
ylabel("Amplitude");
xgrid();

subplot(3,1,3)
plot(t, u_t);
title("AM Modulated Signal u(t)");
xlabel("Time (s)");
ylabel("Amplitude");
xgrid();   `
    },
    {
        id: 2,
        aim: `Experiment 2: To analyze Frequency Modulation (FM) and observe how the message signal affects carrier frequency.`,
        language: "scilab",
        code: `Aim: To analyze the principles of Frequency Modulation (FM) by simulating the generation of
an FM signal using Scilab, and to observe the relationship between the modulating message
signal and the resulting frequency variations in the carrier wave.

clc;
clear;
close;
clf;

// Parameters
Ac = 1;      // Carrier amplitude
Am = 1;      // Message amplitude
fc = 500;    // Carrier frequency (Hz)
fm = 35;     // Message frequency (Hz)
fs = 10000;  // Sampling frequency
beta = 10;   // Modulation index (IMPORTANT)

// Time vector
t = 0:1/fs:0.1;   // 0.1 sec duration

// Angular frequencies
wc = 2 * %pi * fc;
wm = 2 * %pi * fm;

// Message signal
m_t = Am * cos(wm * t);

// Carrier signal
c_t = Ac * cos(wc * t);

// FM signal
s_t = Ac * cos(wc * t + beta * sin(wm * t));

// ---------------- PLOTTING ----------------
subplot(3,1,1)
plot(t, m_t);
title("Message Signal m(t)");
xlabel("Time (s)");
ylabel("Amplitude");
xgrid();

subplot(3,1,2)
plot(t, c_t);
title("Carrier Signal c(t)");
xlabel("Time (s)");
ylabel("Amplitude");
xgrid();

subplot(3,1,3)
plot(t, s_t);
title("FM Modulated Signal s(t)");
xlabel("Time (s)");
ylabel("Amplitude");
xgrid();`
    },
    {
        id: 3,
        aim: `Experiment 3: To simulate Double Sideband Suppressed Carrier (DSB-SC) modulation using given parameters.`,
        language: "scilab",
        code: `Aim: To perform the simulation and analyze the waveform of a Double Sideband Suppressed
Carrier (DSB-SC) signal using Scilab software with the following parameters:
● Modulating Amplitude (Vm): 1V
● Carrier Amplitude (Vc): 5V
● Modulating Frequency (fm): 2kHz
● Carrier Frequency (fc): 20kHz

clc;
clear;
close;
clf;

// ---------------- MESSAGE SIGNAL ----------------
Vm = 1;          // Amplitude of message
fm = 2000;       // 2 kHz
Tm = 1/fm;

t = 0 : Tm/1000 : 6*Tm;   // 6 cycles

m = Vm * sin(2 * %pi * fm * t);

subplot(3,1,1)
plot(t, m);
title('Modulating Signal');
xlabel('Time (sec)');
ylabel('Amplitude (V)');
xgrid();

// ---------------- CARRIER SIGNAL ----------------
Vc = 5;          // Carrier amplitude
fc = 20000;      // 20 kHz

c = Vc * sin(2 * %pi * fc * t);

subplot(3,1,2)
plot(t, c);
title('Carrier Signal');
xlabel('Time (sec)');
ylabel('Amplitude (V)');
xgrid();

// ---------------- DSB-SC SIGNAL ----------------
dsb = m .* c;

subplot(3,1,3)
plot(t, dsb);
title('DSB-SC Signal');
xlabel('Time (sec)');
ylabel('Amplitude (V)');
xgrid();

// ---------------- ENVELOPE (for visualization) ----------------
a = gca();
a.auto_clear = "off";

plot(t, Vc*m, 'r--');    // Upper envelope
plot(t, -Vc*m, 'g--');   // Lower envelope

a.auto_clear = "on";`
    },
    {
        id: 4,
        aim: `Experiment 4: To verify Sampling Theorem:
1. Under-sampling (fs < 2fm)
2. Nyquist rate (fs = 2fm)
3. Over-sampling (fs > 2fm)`,
        language: "scilab",
        code: `Aim : To verify the Sampling Theorem by sampling a continuous-time sine wave at different
rates:
1. Under-sampling: fs <2fm (Aliasing occurs)
2. Nyquist Rate: fs=2fm
3. Over-sampling: fs>2fm (Good reconstruction)


clc;
clear;
close;
clf();

// Parameters
fm = 10;          // Message frequency (Hz)
T = 0.5;          // Duration
t = 0:0.0001:T;   // Continuous time

// Original signal
x = sin(2 * %pi * fm * t);

// -------- Case 1: Under-sampling --------
fs1 = 1.2 * fm;       // < 2fm
n1 = 0:1/fs1:T;
x1 = sin(2 * %pi * fm * n1);

// -------- Case 2: Nyquist Rate --------
fs2 = 2 * fm;         // = 2fm
n2 = 0:1/fs2:T;
x2 = sin(2 * %pi * fm * n2);

// -------- Case 3: Over-sampling --------
fs3 = 10 * fm;        // > 2fm
n3 = 0:1/fs3:T;
x3 = sin(2 * %pi * fm * n3);

// ---------------- PLOTTING ----------------

// Under-sampling
subplot(3,1,1)
a = gca();
a.auto_clear = "off";
plot(t, x, 'r');        // continuous
plot2d3(n1, x1);        // samples
title("Under-sampling (fs < 2fm): Aliasing");
xlabel("Time (s)");
ylabel("Amplitude");
xgrid();
a.auto_clear = "on";

// Nyquist
subplot(3,1,2)
a = gca();
a.auto_clear = "off";
plot(t, x, 'r');
plot2d3(n2, x2);
title("Nyquist Rate (fs = 2fm)");
xlabel("Time (s)");
ylabel("Amplitude");
xgrid();
a.auto_clear = "on";

// Over-sampling
subplot(3,1,3)
a = gca();
a.auto_clear = "off";
plot(t, x, 'r');
plot2d3(n3, x3);
title("Over-sampling (fs > 2fm)");
xlabel("Time (s)");
ylabel("Amplitude");
xgrid();
a.auto_clear = "on";`
    },
    {
        id: 5,
        aim: `Experiment 5: To simulate Pulse Width Modulation (PWM) and study pulse width variation with message signal.`,
        language: "scilab",
        code: `Aim : To simulate and analyze the generation of a Pulse Width Modulation (PWM) signal using
Scilab software and to understand the relationship between message amplitude and pulse
duration.


// Aim: PWM Signal using Scilab
clc;
clear;
close;
clf();

// Time
t = 0:0.001:1;

// Inputs
fc = input("Enter frequency of carrier: ");
fs = input("Enter frequency of message: ");

// -------- Carrier (Triangular Wave) --------
yc = 2*abs(2*(fc*t - floor(fc*t + 0.5))) - 1;  // Proper triangle wave

// -------- Message Signal --------
ym = 0.6 * sin(2 * %pi * fs * t);

// -------- PWM Generation --------
n = length(t);
pwm = zeros(1, n);   // preallocation

for i = 1:n
    if ym(i) >= yc(i) then
        pwm(i) = 1;   // ON
    else
        pwm(i) = 0;   // OFF
    end
end

// -------- PLOTTING --------

// Message
subplot(3,1,1)
plot(t, ym);
title("Message Signal");
xlabel("Time");
ylabel("Amplitude");
xgrid();

// Carrier
subplot(3,1,2)
plot(t, yc);
title("Carrier (Triangular) Signal");
xlabel("Time");
ylabel("Amplitude");
xgrid();

// PWM
subplot(3,1,3)
plot(t, pwm);
title("PWM Signal");
xlabel("Time");
ylabel("Amplitude");
xgrid();`
    },
    {
        id: 6,
        aim: `Experiment 6: To perform Hamming Block Coding using Scilab.`,
        language: "scilab",
        code: `AIM: to perform hamming block codes using scilab

clc;
clear;
close;

// Parameters
k = 4;
n = 7;

// Parity matrix P (4x3)
P = [1 1 0;
     0 1 1;
     1 1 1;
     0 1 0];

disp("Parity matrix P:");
disp(P);

// Generator matrix G = [I | P]
G = [eye(k,k) P];
disp("Generator matrix G:");
disp(G);

// Parity check matrix H = [I | P']
H = [eye(n-k,n-k) P'];
disp("Parity check matrix H:");
disp(H);

// All possible 4-bit messages
All_M = [0 0 0 0;
         0 0 0 1;
         0 0 1 0;
         0 0 1 1;
         0 1 0 0;
         0 1 0 1;
         0 1 1 0;
         0 1 1 1;
         1 0 0 0;
         1 0 0 1;
         1 0 1 0;
         1 0 1 1;
         1 1 0 0;
         1 1 0 1;
         1 1 1 0;
         1 1 1 1];

// Random message selection
RandMessage = grand(1,1,"uin",1,16);  // random integer 1–16
M = All_M(RandMessage,:);

disp("Selected information message M:");
disp(M);

// Codeword generation
C = modulo(M * G, 2);

disp("Encoded codeword C = M * G (mod 2):");
disp(C);`
    },
    {
        id: 7,
        aim: `Experiment 7: To study Polar NRZ and Polar Quaternary Line Coding.`,
        language: "scilab",
        code: `AIM: to study and perform line codes ( polar quaternary ) using scilab


clear;
close;
clc;

// Data stream
I = [0 0 0 1 1 0 1 1 1 0];

// ---------------- POLAR NRZ ----------------
z = 0;
a = 1;

subplot(2,1,1)
b = gca();
b.data_bounds = [0,-1.5; length(I),1.5];
title('Polar NRZ');
xgrid();

for n = 1:length(I)
    t = z:0.01:z+1;
    
    if I(n) == 0 then
        y = -a * ones(t);
    else
        y = a * ones(t);
    end
    
    plot(t, y);
    z = z + 1;
end

// ---------------- POLAR QUATERNARY ----------------
subplot(2,1,2)
b = gca();
b.data_bounds = [0,-2; length(I),2];
title('Polar Quaternary');
xgrid();

z = 0;

for n = 1:2:length(I)-1   // step of 2 (pair bits)
    t = z:0.01:z+2;
    
    if (I(n)==0 & I(n+1)==0) then
        y = (-3/2)*a * ones(t);
    elseif (I(n)==0 & I(n+1)==1) then
        y = (-1/2)*a * ones(t);
    elseif (I(n)==1 & I(n+1)==0) then
        y = (1/2)*a * ones(t);
    else
        y = (3/2)*a * ones(t);
    end
    
    plot(t, y);
    z = z + 2;
end`
    },
    {
        id: 8,
        aim: `Experiment 8: To study Bipolar NRZ AMI and Manchester Encoding.`,
        language: "scilab",
        code: `AIM: to study and perform advanced line codes ( bipolar nrz ami and split phase manchester) using scilab



clear;
close;
clc;
clf;

// Data stream
I = [1 0 1 0 0 1 1 0];

// ---------------- DATA PLOT ----------------
z = 0;
subplot(3,1,1)
a = gca();
a.data_bounds = [0,-1.5; length(I),1.5];
title('Data');
xgrid();

for n = 1:length(I)
    t = z:0.01:z+1;
    y = I(n) * ones(t);
    plot(t, y);
    z = z + 1;
end

// ---------------- BIPOLAR NRZ AMI ----------------
z = 0;
ob = -1;   // previous polarity

subplot(3,1,2)
a = gca();
a.data_bounds = [0,-1.5; length(I),1.5];
title('Bipolar NRZ AMI');
xgrid();

for n = 1:length(I)
    t = z:0.01:z+1;
    
    if I(n) == 0 then
        y = zeros(t);     // zero level
    else
        ob = -ob;         // alternate polarity
        y = ob * ones(t);
    end
    
    plot(t, y);
    z = z + 1;
end

// ---------------- MANCHESTER ----------------
z = 0;

subplot(3,1,3)
a = gca();
a.data_bounds = [0,-1.5; length(I),1.5];
title('Split Phase Manchester');
xgrid();

for n = 1:length(I)
    
    if I(n) == 0 then
        // 0 → low to high
        t = z:0.01:z+0.5;
        plot(t, -1 * ones(t));
        
        t = z+0.5:0.01:z+1;
        plot(t, 1 * ones(t));
        
    else
        // 1 → high to low
        t = z:0.01:z+0.5;
        plot(t, 1 * ones(t));
        
        t = z+0.5:0.01:z+1;
        plot(t, -1 * ones(t));
    end
    
    z = z + 1;
end`
    }
];